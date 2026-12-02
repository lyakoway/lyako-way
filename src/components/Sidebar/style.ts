import styled, { keyframes } from "styled-components";
import {
  PANEL_TEXT,
  PANEL_TEXT_MUTED,
  PANEL_BORDER,
  PANEL_ELEVATED,
} from "src/common/lib/panelStyles";
import { controlButtonBase } from "src/common/lib/controlButton";

// Визитка в стиле vCard: всегда развёрнута; на десктопе (≥1024px)
// «прилипает» слева.
export const SidebarWrapper = styled.aside`
  padding: 15px;
  /* ≤767px — зазор между блоками 18px; ≥768px — 26px. */
  margin-bottom: 18px;
  border-radius: 20px;
  background: var(--panel-bg);
  border: 1px solid ${PANEL_BORDER};
  ${({ theme }) => theme.shadow.NonClickable};

  /* Ниже 580px панель во всю ширину экрана — без боковых границ. */
  @media (max-width: 579px) {
    border-left: none;
    border-right: none;
  }

  @media (min-width: 580px) {
    padding: 30px;
  }

  @media (min-width: 768px) {
    margin-bottom: 26px;
  }

  @media (min-width: 1250px) {
    position: sticky;
    top: 60px;
    margin-bottom: 0;
    /* Высота = высоте блока «Дом» (комната ограничена теми же 660px):
       обе карточки начинаются и заканчиваются на одной линии. */
    height: 660px;
    /* Контент распределяется по всей высоте с одинаковыми зазорами: все
       элементы (инфо-блок, разделители, мессенджеры, настройки) — прямые
       участники флекса (группы раскрыты через display: contents), поэтому
       расстояния между ними и от краёв карточки равные. */
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    padding-top: 60px;
    padding-bottom: 60px;
    /* Фиксированная колонка: min-width:0 гасит min-content от имени без
       переносов, иначе при смене языка (русское имя длиннее английского)
       меняется ширина сайдбара и всего контента справа. */
    flex: 0 0 300px;
    min-width: 0;
  }
`;

export const SidebarInfo = styled.div`
  position: relative;
  /* Reveal (обёртка этого блока) вешает transform → создаёт стековый контекст,
     из-за чего попап настроек (внутри) уходил ЗА нижний блок «Обо Мне».
     Поднимаем весь блок выше MainContent (z:auto), но ниже навбара (z:5),
     чтобы попап рисовался поверх контента ниже. */
  z-index: 4;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;

  @media (min-width: 580px) {
    gap: 25px;
  }

  @media (min-width: 1250px) {
    flex-direction: column;
  }
`;

export const AvatarBox = styled.figure`
  display: block;
  margin: 0;
  flex-shrink: 0;
  overflow: hidden;
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background: ${PANEL_ELEVATED};
  border: 1px solid ${PANEL_BORDER};

  @media (min-width: 580px) {
    width: 120px;
    height: 120px;
    border-radius: 30px;
  }
`;

export const InfoContent = styled.div`
  /* min-width:0 + flex:1 — чтобы блок сжимался и имя переносилось, а не
     распирало строку. */
  min-width: 0;
  flex: 1;

  /* <1250px рядом (в правом верхнем углу) шестерёнка — резервируем справа
     место, чтобы имя переносилось и не заходило под неё. */
  @media (max-width: 1249px) {
    padding-right: 44px;
  }

  @media (min-width: 1250px) {
    padding-right: 0;
    text-align: center;
  }
`;

// Ниже имени идёт знак бренда (BrandMark), поэтому отступ меньше, чем зазор
// «знак → чип с должностью»: имя и название читаются одной группой.
export const Name = styled.h1`
  margin: 0 0 7px;
  color: ${PANEL_TEXT};
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.25px;
  /* Длинное имя переносится по словам, а не уходит под шестерёнку. */
  overflow-wrap: break-word;

  @media (min-width: 580px) {
    font-size: 26px;
    margin-bottom: 10px;
  }

  @media (min-width: 1250px) {
    /* Имя всегда в одну строку: nowrap + чуть меньший кегль — при 26px
       «Алексей Мазуренко» (≈239px) стоял ровно на границе inner-ширины
       колонки 300px (240px) и переносился от любого зума/округления. */
    white-space: nowrap;
    font-size: 24px;
    text-align: center;
  }
`;

export const JobTitle = styled.p`
  /* Чип по ширине текста, но не шире карточки: длинная должность
     переносится внутри чипа, а не выезжает за его границы. */
  width: max-content;
  max-width: 100%;
  overflow-wrap: anywhere;
  text-align: center;
  padding: 3px 12px;
  border-radius: 8px;
  /* Тёмная подложка + непрозрачный белый текст: контраст ~7:1 (AA) на светлой
     панели, где прежний полупрозрачный текст на светлом чипе давал ~3.4:1. */
  color: ${PANEL_TEXT};
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid ${PANEL_BORDER};
  font-size: 12px;
  font-weight: 400;

  /* <580px — без подложки: три строки правее аватарки (80px) не должны
     быть выше самой аватарки. */
  @media (max-width: 579px) {
    padding: 0;
    background: none;
    border: none;
    line-height: 1.2;
  }

  @media (min-width: 1250px) {
    margin: 0 auto;
  }
`;

export const SidebarMore = styled.div`
  @media (min-width: 1250px) {
    /* раскрыть группу, чтобы её дети участвовали в раскладке сайдбара */
    display: contents;
  }
`;

export const Separator = styled.div`
  width: 100%;
  height: 1px;
  margin: 16px 0;
  background: ${PANEL_BORDER};

  @media (min-width: 580px) {
    margin: 24px 0;
  }

  /* На десктопе зазоры вокруг линии задаёт равномерное распределение
     сайдбара (space-evenly) — собственные отступы линии выключены. */
  @media (min-width: 1250px) {
    margin: 0;
  }
`;

// Группа контактов (разделитель + список). До 1250px скрыта: там навбар
// сверху, а контакты показываются в разделе «Контакты». Видна только в
// двухколоночной раскладке (≥1250px), где сайдбар — левая колонка.
export const ContactsGroup = styled.div`
  @media (max-width: 1249px) {
    display: none;
  }

  @media (min-width: 1250px) {
    /* раскрыть группу, чтобы разделитель и список распределялись
       равномерно вместе с остальными элементами сайдбара */
    display: contents;
  }
`;

export const ContactsList = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const ContactItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-width: 100%;
`;

// Плашка иконки строки (телефон/мессенджеры/локация). В отличие от IconBox
// не форсирует fill — корректно показывает outline-иконки (stroke).
export const RowIconBox = styled.span`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: ${PANEL_ELEVATED};
  border: 1px solid ${PANEL_BORDER};
  color: ${PANEL_TEXT};

  svg {
    width: 20px;
    height: 20px;
  }

  @media (min-width: 580px) {
    width: 48px;
    height: 48px;
    border-radius: 12px;

    svg {
      width: 22px;
      height: 22px;
    }
  }
`;

// Кликабельная иконка-обёртка (напр. почта в сайдбаре — только иконка).
export const IconLink = styled.a`
  display: inline-flex;
  border-radius: 12px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:hover > div {
    border-color: ${({ theme }) => theme.color.basic.primaryLight};
    color: ${({ theme }) => theme.color.basic.primaryLight};
  }
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;

  a,
  address {
    color: ${PANEL_TEXT};
    font-size: 13px;
    text-decoration: none;
    font-style: normal;
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  a:hover {
    color: ${({ theme }) => theme.color.basic.primaryLight};
  }
`;

export const ContactTitle = styled.p`
  /* Отступ до кнопок — как у заголовка «Настройки» (SettingsTitle). */
  margin: 0 0 10px;
  color: ${PANEL_TEXT_MUTED};
  font-size: 12px;
  text-transform: uppercase;
`;

export const MessengerLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 22px;

  /* Иконки-кнопки в одном стиле с контролами «Настроек» (EN / тема / лайк):
     рамка + приподнятый фон, оранжевый акцент при наведении. */
  a {
    ${controlButtonBase}
  }
`;

// Блок «Настройки»: заголовок с шестерёнкой по центру, ниже — кнопки по центру.
export const SettingsBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Десктопная раскладка настроек (секция «Настройки» + разделитель). Ниже
// 1250px скрыта через CSS — вместо неё показывается шестерёнка в углу
// (SettingsCorner). Переключение раскладки на CSS, а не на JS, чтобы не было
// «прыжка» раскладки на медленной сети (SSR-разметка = финальная).
export const DesktopSettings = styled.div`
  @media (max-width: 1249px) {
    display: none;
  }

  @media (min-width: 1250px) {
    /* раскрыть группу — как ContactsGroup (см. выше) */
    display: contents;
  }
`;

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

// Заголовок «Настройки» + белая крутящаяся шестерёнка справа от надписи.
export const SettingsTitle = styled.p`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 0 10px;
  color: ${PANEL_TEXT_MUTED};
  font-size: 12px;
  line-height: 1;
  text-transform: uppercase;

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    fill: ${PANEL_TEXT};
    animation: ${spin} 6s linear infinite;
  }
`;

// Ряд кнопок (язык / тема / лайк) под заголовком «Настройки».
export const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
`;

// Обёртка каждой кнопки (лайк / тема / язык) — без фона/рамки, центрирование.
export const ControlItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 44px;
  padding: 0;
`;

/* ——— Компактный режим (<1250px): шестерёнка в углу блока + попап ——— */

// Правый верхний угол блока аватар+имя (SidebarInfo — position: relative).
export const SettingsCorner = styled.div`
  position: absolute;
  top: 0;
  right: 0;

  /* Компактный режим: шестерёнка в углу. На десктопе (≥1250px) вместо неё —
     секция «Настройки» (DesktopSettings). Переключение через CSS. */
  @media (min-width: 1250px) {
    display: none;
  }
`;

// Кнопка-шестерёнка: белая при закрытом попапе, оранжевая при открытом.
// Оформлена как остальные контролы (кнопка EN и т.п.): фон + рамка + оранжевый
// акцент. Появляется только в компактном режиме (см. SettingsCorner).
export const GearButton = styled.button`
  ${controlButtonBase}

  svg {
    fill: currentColor;
    animation: ${spin} 6s linear infinite;
  }

  /* Открыт попап — светло-оранжевая (как подсветка иконок при наведении). */
  &[aria-expanded="true"] {
    color: ${({ theme }) => theme.color.basic.primaryLight};
    border-color: ${({ theme }) => theme.color.basic.primaryLight};
  }
`;

// Попап с кнопками (лайк/тема/язык), выпадает из шестерёнки вниз.
export const SettingsPopup = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 12px 22px 12px 16px;
  border-radius: 16px;
  background: var(--panel-bg);
  border: 1px solid ${PANEL_BORDER};
  ${({ theme }) => theme.shadow.NonClickable};

  /* стрелочка вверх к шестерёнке */
  &::after {
    content: "";
    position: absolute;
    bottom: 100%;
    right: 14px;
    transform: translateY(50%) rotate(45deg);
    width: 12px;
    height: 12px;
    background: var(--panel-bg);
    border-left: 1px solid ${PANEL_BORDER};
    border-top: 1px solid ${PANEL_BORDER};
  }

  /* <768px — кнопки в столбик, попап выпадает вниз от шестерёнки. */
  @media (max-width: 767.98px) {
    flex-direction: column;
    gap: 14px;
    padding: 16px;
  }
`;
