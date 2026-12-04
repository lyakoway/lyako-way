import React from "react";
import styled from "styled-components";

// Полка с книгами, нарисованная кодом вместо растровых books.png/booksn.png.
// Геометрия и цвета сняты попиксельно с оригинала (209×96):
//   — доска: x 1–202, лицевая грань y 77.5–87.5 + тень под ней;
//   — белая книга «CSS»: x 27–45, верх y 18, тёмная шапка снизу (y 63–79);
//   — тёмная книга «HTML»: x 45–61, верх y 6, тёмная куртка до y 63, ниже —
//     светлая полоса; справа узкая тень;
//   — наклонная книга «JS»: того же формата, что книги стека (16×60), с
//     наклоном −10° и тёмной шапкой снизу; верхом опирается на «HTML»,
//     низом стоит на доске;
//   — книги стека AI Engineer / MLOps / Python;
//   — цветок: 6 лепестков вокруг жёлтой сердцевины, стебель с двумя парами
//     листьев, жёлтый горшок с оранжевой полосой под кромкой. От книг горшок
//     отделён небольшим промежутком (~10).
// Надписи на корешках, как в оригинале, повёрнуты на 90° по часовой и
// отцентрованы по корешку (см. spineText).
// В тёмной теме палитра приглушается (замер с booksn.png: цвета ×~0.6).
// Плавная смена темы — как у прежних фонов (fill 4s ease, см. bgTransition).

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

  /* ——— Тёмные части книг: шапки, куртка «HTML», надпись «JS» ——— */
  & .ink-dark {
    fill: #373737;
  }
  & .ink-darker {
    fill: #2e2e2e;
  }

  /* ——— Белая книга «CSS»: белая и серая половины корешка ——— */
  & .b-css-face {
    fill: #e1e1e1;
  }
  & .b-css-side {
    fill: #cccccc;
  }
  & .b-css-text {
    fill: #444444;
  }

  /* ——— Тёмная книга «HTML» ——— */
  & .b-html-face {
    fill: #e1e1e1;
  }
  & .b-html-side {
    fill: #b4b4b3;
  }
  & .b-html-edge {
    fill: #767676;
  }
  & .b-html-edge-r {
    fill: #252525;
  }
  & .b-html-shadow {
    fill: rgba(0, 0, 0, 0.32);
  }
  & .b-html-text {
    fill: #b4b4b3;
  }

  /* ——— Наклонная книга ——— */
  & .b-lean-face {
    fill: #e6e2d0;
  }
  & .b-lean-side {
    fill: #d0ccbc;
  }
  & .b-lean-text {
    fill: #373737;
  }

  /* ——— Книги стека ——— */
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

  /* ——— Тёмная тема: палитра приглушена (замер booksn.png) ——— */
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

  html[data-theme="dark"] & .ink-dark {
    fill: #2e3337;
  }
  html[data-theme="dark"] & .ink-darker {
    fill: #292e33;
  }

  html[data-theme="dark"] & .b-css-face,
  html[data-theme="dark"] & .b-html-face {
    fill: #8a8f93;
  }
  html[data-theme="dark"] & .b-css-side {
    fill: #7e8488;
  }
  html[data-theme="dark"] & .b-css-text {
    fill: #2e3337;
  }

  html[data-theme="dark"] & .b-html-side,
  html[data-theme="dark"] & .b-html-text {
    fill: #71777b;
  }
  html[data-theme="dark"] & .b-html-edge {
    fill: #50555a;
  }
  html[data-theme="dark"] & .b-html-edge-r {
    fill: #252a2f;
  }

  html[data-theme="dark"] & .b-lean-face {
    fill: #8d8f8a;
  }
  html[data-theme="dark"] & .b-lean-side {
    fill: #818483;
  }
  html[data-theme="dark"] & .b-lean-text {
    fill: #2e3337;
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

// Наклонная книга «JS» — до поворота это прямоугольник 16×60 (формат книг
// стека). Повёрнута на −10° вокруг середины низа: низ стоит на доске, верх
// уходит влево — к книге «HTML». Наклон меньше оригинального (−12°): при
// такой толщине книга иначе дотягивается до «AI Engineer».
const LEAN = { x: 73, y: 18, w: 16, h: 60, cap: 15 };
const LEAN_TRANSFORM = `rotate(-10 ${LEAN.x + LEAN.w / 2} ${LEAN.y + LEAN.h})`;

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
        <rect x="55" y="10" width="42" height="69" />
      </clipPath>
      {/* Скруглённый контур корешка наклонной книги (в её системе координат) */}
      <clipPath id="sb-lean">
        <rect x={LEAN.x} y={LEAN.y} width={LEAN.w} height={LEAN.h} rx="2" />
      </clipPath>
    </defs>

    {/* ——— Доска полки ——— */}
    <rect className="plank-under-shadow-1" x="7" y="87.8" width="188" height="1.6" rx="0.8" />
    <rect className="plank-under-shadow-2" x="12" y="89.3" width="180" height="1.2" rx="0.6" />
    <rect className="plank-face" x="1" y="77.5" width="201" height="10" rx="1.2" />
    <rect x="1" y="77.5" width="201" height="10" rx="1.2" fill="url(#sb-grain)" />
    <rect className="plank-top-edge" x="1.8" y="77.7" width="199.4" height="1.1" rx="0.5" />
    <rect className="plank-bottom-edge" x="1.8" y="86.3" width="199.4" height="1.1" rx="0.5" />

    {/* ——— Белая книга «CSS» ——— */}
    <g>
      <rect className="b-css-face" x="27" y="18" width="9" height="61" />
      <rect className="b-css-side" x="36" y="18" width="9" height="61" />
      {/* Тёмная шапка снизу, до верха доски */}
      <rect className="ink-dark" x="27" y="63" width="9" height="16" />
      <rect className="ink-darker" x="36" y="63" width="9" height="16" />
      {/* Надпись — по центру корешка, в середине светлой части */}
      <text className="b-css-text" {...SPINE_FONT} {...spineText(36, 40.5, 8.5)} fontWeight={700}>
        CSS
      </text>
    </g>

    {/* ——— Тёмная книга «HTML» ——— */}
    <g>
      {/* Узкая тень справа, как на оригинале */}
      <rect className="b-html-shadow" x="61" y="7" width="2" height="72" />
      {/* Светлое тело: белая и серая половины, снизу видно 16px */}
      <rect className="b-html-face" x="45" y="6" width="8" height="73" />
      <rect className="b-html-side" x="53" y="6" width="8" height="73" />
      {/* Тёмная куртка сверху (до y=63) с кромками: светлее слева, темнее справа */}
      <rect className="ink-dark" x="45" y="6" width="8" height="57" />
      <rect className="ink-darker" x="53" y="6" width="8" height="57" />
      <rect className="b-html-edge" x="45" y="6" width="1" height="57" />
      <rect className="b-html-edge-r" x="60" y="6" width="1" height="57" />
      <text
        className="b-html-text"
        {...SPINE_FONT}
        {...spineText(53.5, 38, 8.5)}
        fontWeight={700}
        textLength={22}
        lengthAdjust="spacingAndGlyphs"
      >
        HTML
      </text>
    </g>

    {/* ——— Наклонная книга «JS» ——— */}
    <g clipPath="url(#sb-lean-base)">
      <g transform={LEAN_TRANSFORM} clipPath="url(#sb-lean)">
        <rect className="b-lean-face" x={LEAN.x} y={LEAN.y} width={LEAN.w} height={LEAN.h} />
        <rect
          className="b-lean-side"
          x={LEAN.x + LEAN.w / 2}
          y={LEAN.y}
          width={LEAN.w / 2}
          height={LEAN.h}
        />
        {/* Тёмная шапка снизу — граница перпендикулярна корешку */}
        <rect
          className="ink-dark"
          x={LEAN.x}
          y={LEAN.y + LEAN.h - LEAN.cap}
          width={LEAN.w / 2}
          height={LEAN.cap}
        />
        <rect
          className="ink-darker"
          x={LEAN.x + LEAN.w / 2}
          y={LEAN.y + LEAN.h - LEAN.cap}
          width={LEAN.w / 2}
          height={LEAN.cap}
        />
        <text
          className="b-lean-text"
          {...SPINE_FONT}
          {...spineText(LEAN.x + LEAN.w / 2, LEAN.y + 23, 9)}
          fontWeight={700}
          textLength={9}
          lengthAdjust="spacingAndGlyphs"
        >
          JS
        </text>
      </g>
    </g>

    {/* ——— Книги стека ——— */}
    <g>
      {/* AI Engineer */}
      <rect className="nb-teal" x="92" y="14" width="16" height="65" rx="1.5" />
      <rect x="92" y="14" width="16" height="3" rx="1.5" fill="rgba(0,0,0,0.22)" />
      <rect x="92" y="76" width="16" height="3" fill="rgba(0,0,0,0.22)" />
      <rect x="106" y="14" width="2" height="65" fill="rgba(0,0,0,0.12)" />
      <text
        className="nb-text-light"
        {...SPINE_FONT}
        {...spineText(100, 46.5, 8)}
        fontWeight={600}
        letterSpacing="0.3"
      >
        AI Engineer
      </text>

      {/* MLOps */}
      <rect className="nb-orange" x="112" y="24" width="16" height="55" rx="1.5" />
      <rect x="112" y="24" width="16" height="3" rx="1.5" fill="rgba(0,0,0,0.22)" />
      <rect x="112" y="76" width="16" height="3" fill="rgba(0,0,0,0.22)" />
      <rect x="126" y="24" width="2" height="55" fill="rgba(0,0,0,0.12)" />
      <text
        className="nb-text-dark"
        {...SPINE_FONT}
        {...spineText(120, 51.5, 8)}
        fontWeight={600}
        letterSpacing="0.3"
      >
        MLOps
      </text>

      {/* Python */}
      <rect className="nb-slate" x="132" y="20" width="16" height="59" rx="1.5" />
      <rect x="132" y="20" width="16" height="3" rx="1.5" fill="rgba(0,0,0,0.22)" />
      <rect x="132" y="76" width="16" height="3" fill="rgba(0,0,0,0.22)" />
      <rect x="146" y="20" width="2" height="59" fill="rgba(0,0,0,0.12)" />
      <text
        className="nb-text-light"
        {...SPINE_FONT}
        {...spineText(140, 49.5, 8)}
        fontWeight={600}
        letterSpacing="0.3"
      >
        Python
      </text>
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
