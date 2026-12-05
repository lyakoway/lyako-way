import React from "react";
import styled from "styled-components";

// Полка с книгами, нарисованная кодом вместо растровых books.png/booksn.png.
// Размеры и положение сняты с оригинала (209×96):
//   — доска: x 1–202, лицевая грань y 77.5–87.5 + тень под ней;
//   — книги CSS и HTML (HTML выше), наклонная книга «JS» (опирается на
//     «HTML») и книги стека AI Engineer / MLOps / Python — все в одном
//     стиле (см. Spine): цветной корешок, тёмные полоски сверху и снизу,
//     притенённая правая грань, надпись по центру;
//   — цветок: 6 лепестков вокруг жёлтой сердцевины, стебель с двумя парами
//     листьев, жёлтый горшок с оранжевой полосой под кромкой. От книг горшок
//     отделён небольшим промежутком (~10).
// Надписи на корешках повёрнуты на 90° по часовой и отцентрованы по корешку
// (см. spineText).
// В тёмной теме палитра приглушается (цвета ×~0.6, как у остальных элементов
// сцены). Плавная смена темы — как у прежних фонов (fill 4s ease, см.
// bgTransition).

const ShelfSvg = styled.svg`
  display: block;

  & * {
    transition: fill 4s ease;
  }

  /* ——— Доска ——— */
  & .plank-face {
    fill: #29485d;
  }
  & .plank-top-edge {
    fill: #2f4f65;
  }
  & .plank-bottom-edge {
    fill: #234259;
  }
  & .plank-under-shadow-1 {
    fill: #19436e;
    opacity: 0.45;
  }
  & .plank-under-shadow-2 {
    fill: #19436e;
    opacity: 0.2;
  }

  /* ——— Книги ——— */
  & .nb-blue {
    fill: #4a8fe0;
  }
  & .nb-red {
    fill: #f2664a;
  }
  & .nb-yellow {
    fill: #ffd93b;
  }
  & .nb-teal {
    fill: #3aacbc;
  }
  & .nb-orange {
    fill: #ff8f3b;
  }
  & .nb-slate {
    fill: #52688f;
  }
  & .nb-text-light {
    fill: #ffffff;
  }
  & .nb-text-dark {
    fill: #3d2c15;
  }

  /* ——— Цветок и горшок ——— */
  & .fl-petal {
    fill: #fe8560;
  }
  & .fl-center {
    fill: #ffc900;
  }
  & .fl-stem {
    fill: #24425a;
  }
  & .pot-rim,
  & .pot-body {
    fill: #ffc500;
  }
  & .pot-band {
    fill: #ef7469;
  }

  /* ——— Тёмная тема: палитра приглушена ——— */
  html[data-theme="dark"] & .plank-face {
    fill: #263c4c;
  }
  html[data-theme="dark"] & .plank-top-edge {
    fill: #283e4e;
  }
  html[data-theme="dark"] & .plank-bottom-edge {
    fill: #233a4a;
  }
  html[data-theme="dark"] & .plank-under-shadow-1,
  html[data-theme="dark"] & .plank-under-shadow-2 {
    fill: #1e3955;
  }

  html[data-theme="dark"] & .nb-blue {
    fill: #305c96;
  }
  html[data-theme="dark"] & .nb-red {
    fill: #a14430;
  }
  html[data-theme="dark"] & .nb-yellow {
    fill: #ab9029;
  }
  html[data-theme="dark"] & .nb-teal {
    fill: #256874;
  }
  html[data-theme="dark"] & .nb-orange {
    fill: #a0602e;
  }
  html[data-theme="dark"] & .nb-slate {
    fill: #354259;
  }
  html[data-theme="dark"] & .nb-text-light {
    fill: #a7adb2;
  }
  html[data-theme="dark"] & .nb-text-dark {
    fill: #2a2417;
  }

  html[data-theme="dark"] & .fl-petal {
    fill: #9a5d4e;
  }
  html[data-theme="dark"] & .fl-center {
    fill: #9a7e1a;
  }
  html[data-theme="dark"] & .fl-stem {
    fill: #243a4c;
  }
  html[data-theme="dark"] & .pot-rim,
  html[data-theme="dark"] & .pot-body {
    fill: #9a7e1a;
  }
  html[data-theme="dark"] & .pot-band {
    fill: #915453;
  }
`;

const SPINE_FONT = { fontFamily: "Poppins, sans-serif" } as const;

// Надпись вдоль корешка: текст повёрнут на 90° по часовой и идёт сверху
// вниз. Опорная линия проходит через (x, y), а буквы отходят от неё — после
// поворота это вправо. Поэтому, чтобы заглавные буквы встали по центру
// корешка (cx), опорную линию смещаем влево на половину их высоты
// (у Poppins высота заглавных — 0.7 от кегля).
const spineText = (cx: number, cy: number, fontSize: number) => {
  const x = cx - fontSize * 0.35;
  return {
    x,
    y: cy,
    fontSize,
    textAnchor: "middle" as const,
    transform: `rotate(90 ${x} ${cy})`,
  };
};

// Толщина книги и детали корешка, одинаковые для всех книг полки.
const SPINE = { width: 16, band: 3, edge: 2 } as const;

// Корешок книги: цветной, со скруглёнными углами, тёмными полосками сверху
// и снизу и притенённой правой гранью. (x, y) — левый верхний угол, h —
// высота. Для наклонной книги координаты задаются до поворота.
const Spine: React.FC<{ x: number; y: number; h: number; color: string }> = ({
  x,
  y,
  h,
  color,
}) => (
  <>
    <rect className={color} x={x} y={y} width={SPINE.width} height={h} rx="1.5" />
    <rect x={x} y={y} width={SPINE.width} height={SPINE.band} rx="1.5" fill="rgba(0,0,0,0.22)" />
    <rect
      x={x}
      y={y + h - SPINE.band}
      width={SPINE.width}
      height={SPINE.band}
      fill="rgba(0,0,0,0.22)"
    />
    <rect
      x={x + SPINE.width - SPINE.edge}
      y={y}
      width={SPINE.edge}
      height={h}
      fill="rgba(0,0,0,0.12)"
    />
  </>
);

// Надпись на корешке: по центру светлой части (между полосками). На светлых
// корешках (жёлтый, оранжевый) текст тёмный — dark.
const SpineLabel: React.FC<{
  x: number;
  y: number;
  h: number;
  dark?: boolean;
  children: React.ReactNode;
}> = ({ x, y, h, dark, children }) => (
  <text
    className={dark ? "nb-text-dark" : "nb-text-light"}
    {...SPINE_FONT}
    {...spineText(x + SPINE.width / 2, y + h / 2, 8)}
    fontWeight={600}
    letterSpacing="0.3"
  >
    {children}
  </text>
);

// Наклонная книга «JS»: до поворота это корешок 16×60. Повёрнута на −10°
// вокруг середины низа: низ стоит на доске, верх уходит влево — к книге
// «HTML». Наклон меньше оригинального (−12°): при такой толщине книга иначе
// дотягивается до «AI Engineer».
const LEAN = { x: 71.5, y: 18, h: 60 };
const LEAN_TRANSFORM = `rotate(-10 ${LEAN.x + SPINE.width / 2} ${LEAN.y + LEAN.h})`;

export const ShelfBooks: React.FC = () => (
  <ShelfSvg
    viewBox="0 0 209 96"
    width="212"
    height="96"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      {/* Диагональная фактура доски (зерно на растровом оригинале) */}
      <pattern
        id="sb-grain"
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(0, 0, 0, 0.10)" strokeWidth="1.1" />
      </pattern>
      {/* Наклонная книга не заходит на лицевую грань доски */}
      <clipPath id="sb-lean-base">
        <rect x="50" y="10" width="47" height="69" />
      </clipPath>
    </defs>

    {/* ——— Доска полки ——— */}
    <rect className="plank-under-shadow-1" x="7" y="87.8" width="188" height="1.6" rx="0.8" />
    <rect className="plank-under-shadow-2" x="12" y="89.3" width="180" height="1.2" rx="0.6" />
    <rect className="plank-face" x="1" y="77.5" width="201" height="10" rx="1.2" />
    <rect x="1" y="77.5" width="201" height="10" rx="1.2" fill="url(#sb-grain)" />
    <rect className="plank-top-edge" x="1.8" y="77.7" width="199.4" height="1.1" rx="0.5" />
    <rect className="plank-bottom-edge" x="1.8" y="86.3" width="199.4" height="1.1" rx="0.5" />

    {/* ——— Книги CSS и HTML ——— */}
    <g>
      <Spine x={28} y={18} h={61} color="nb-blue" />
      <SpineLabel x={28} y={18} h={61}>
        CSS
      </SpineLabel>
      <Spine x={45} y={6} h={73} color="nb-red" />
      <SpineLabel x={45} y={6} h={73}>
        HTML
      </SpineLabel>
    </g>

    {/* ——— Наклонная книга «JS» ——— */}
    <g clipPath="url(#sb-lean-base)">
      <g transform={LEAN_TRANSFORM}>
        <Spine x={LEAN.x} y={LEAN.y} h={LEAN.h} color="nb-yellow" />
        <SpineLabel x={LEAN.x} y={LEAN.y} h={LEAN.h} dark>
          JS
        </SpineLabel>
      </g>
    </g>

    {/* ——— Книги стека ——— */}
    <g>
      {/* AI Engineer выше остальных: длинное название должно помещаться
          свободно, с полями сверху и снизу */}
      <Spine x={92} y={6} h={73} color="nb-teal" />
      <SpineLabel x={92} y={6} h={73}>
        AI Engineer
      </SpineLabel>

      <Spine x={112} y={24} h={55} color="nb-orange" />
      <SpineLabel x={112} y={24} h={55} dark>
        MLOps
      </SpineLabel>

      <Spine x={132} y={20} h={59} color="nb-slate" />
      <SpineLabel x={132} y={20} h={59}>
        Python
      </SpineLabel>
    </g>

    {/* ——— Цветок в горшке — сдвинут вправо: небольшой отступ от книг ——— */}
    <g transform="translate(4 0)">
      {/* стебель и листья */}
      <rect className="fl-stem" x="169.6" y="18" width="1.8" height="35" />
      <ellipse className="fl-stem" cx="163.5" cy="29.5" rx="6.8" ry="3.2" transform="rotate(10 163.5 29.5)" />
      <ellipse className="fl-stem" cx="177.5" cy="29.5" rx="6.8" ry="3.2" transform="rotate(-10 177.5 29.5)" />
      <ellipse className="fl-stem" cx="163.5" cy="38.5" rx="6.8" ry="3.2" transform="rotate(-6 163.5 38.5)" />
      <ellipse className="fl-stem" cx="177.5" cy="38.5" rx="6.8" ry="3.2" transform="rotate(6 177.5 38.5)" />
      {/* лепестки и сердцевина */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <circle
            key={angle}
            className="fl-petal"
            cx={170.5 + 7.5 * Math.cos(rad)}
            cy={12.5 + 7.5 * Math.sin(rad)}
            r="6"
          />
        );
      })}
      <circle className="fl-center" cx="170.5" cy="12.5" r="6" />

      {/* горшок */}
      <rect className="pot-rim" x="153.8" y="51.8" width="34.4" height="4.6" rx="0.8" />
      <path className="pot-band" d="M155.5 56.4 H186.5 L186.1 60.2 H155.9 Z" />
      <path className="pot-body" d="M155.9 60.2 H186.1 L184 78 H158 Z" />
    </g>
  </ShelfSvg>
);
