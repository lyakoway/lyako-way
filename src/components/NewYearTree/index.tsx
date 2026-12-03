import React, { useEffect, useRef } from "react";
import styled, { keyframes, css } from "styled-components";
import { useIsomorphicLayoutEffect } from "src/features/customHooks";
import { ReactComponent as ChristmasTree } from "src/common/icon/christmasTree.svg";

// 🌈 Цвета гирлянды
const lightColors = [
  "#ff3b3b",
  "#ffd93b",
  "#3bff6f",
  "#3bd9ff",
  "#ff8560",
  "#ff8f3b",
];

// ✨ Мигание
const blink = keyframes`
    0%   { opacity: 1; }
    40%  { opacity: 0.3; }
    60%  { opacity: 0.8; }
    100% { opacity: 1; }
`;

// Отрисовка ёлки (прорисовка контура по штрихам + последовательное зажигание
// гирлянды) проигрывается один раз за загрузку страницы. Флаг живёт на уровне
// модуля: переживает переходы по навигации (дерево уже нарисовано) и
// сбрасывается при перезагрузке страницы. Ставится не при монтировании, а
// через 150ms, чтобы Strict Mode (двойное монтирование в dev) не принимал
// повторное монтирование за возврат на страницу.
let treeShownThisLoad = false;

const Tree = styled.div<{
  $animate: boolean;
  $lit: boolean;
  $drawn: boolean;
}>`
  position: relative;
  left: -20px;
  z-index: 5;
  /* Ёлку немного уменьшили (якорь — левый нижний угол: стоит на месте),
     чтобы большая часть помещалась в панель. */
  transform: scale(0.85);
  transform-origin: bottom left;

  path {
    stroke: #fff;
  }

  /* Повторный показ: дерево уже отрисовано — контур виден целиком. В SVG
     каждый штрих скрыт (stroke-dashoffset = длине штриха) и проявляется
     встроенной SMIL-анимацией; здесь показываем её конечное состояние. */
  ${({ $drawn }) =>
    $drawn &&
    css`
      path {
        stroke-dashoffset: 0;
      }
    `}

  path.christmasTree_svg__light {
    ${({ $animate, $lit }) =>
      $animate
        ? css`
            /* Первый показ: лампы зажигаются по очереди, с 24-й секунды. */
            animation: ${blink} 1.8s ease-in-out infinite;
            animation-delay: 6s;
          `
        : $lit
        ? css`
            /* Дерево уже «отрисовано» в этой загрузке страницы: гирлянда
               мигает сразу, без повторной постановки света. */
            animation: ${blink} 1.8s ease-in-out infinite;
          `
        : ""}

    ${({ $animate, $lit }) => {
      let styles = "";

      for (let i = 1; i <= 101; i++) {
        const color = lightColors[(i - 1) % lightColors.length];
        const delay = $animate
          ? `animation-delay: ${24 + i * 0.15}s;`
          : $lit
          ? `animation-delay: ${(i % 6) * 0.3}s;`
          : "";

        styles += `
          &:nth-of-type(${i}) {
            stroke: ${color};
            filter: drop-shadow(0 0 6px ${color})
                    drop-shadow(0 0 12px ${color});
            ${delay}
          }
        `;
      }

      return styles;
    }}
  }
`;

interface NewYearTreeProps {
  themeLight: boolean;
}

export const NewYearTree: React.FC<NewYearTreeProps> = ({ themeLight }) => {
  // Роль этого монтирования фиксируется один раз: первый показ в данной
  // загрузке страницы играет постановку целиком, повторные монтирования
  // (возвраты по навигации) — сразу с нарисованным деревом и зажжённой
  // гирляндой.
  const firstShowRef = useRef(!treeShownThisLoad);
  const firstShow = firstShowRef.current;
  const drawn = !firstShow;
  const animate = !themeLight && firstShow;
  const lit = !themeLight && drawn;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!firstShow) return;
    const t = setTimeout(() => {
      treeShownThisLoad = true;
    }, 150);
    return () => clearTimeout(t);
  }, [firstShow]);

  useIsomorphicLayoutEffect(() => {
    if (firstShow) return;
    // Прорисовка контура — SMIL-анимации внутри самого SVG, и они стартуют
    // заново при каждом монтировании (новый <svg> — новая временная шкала).
    // Поэтому до первой отрисовки кадра убираем их: остаётся контур целиком
    // (stroke-dashoffset: 0 выше).
    rootRef.current
      ?.querySelectorAll("animate")
      .forEach((node) => node.remove());
  }, [firstShow]);

  return (
    <Tree ref={rootRef} $animate={animate} $lit={lit} $drawn={drawn}>
      <ChristmasTree />
    </Tree>
  );
};
