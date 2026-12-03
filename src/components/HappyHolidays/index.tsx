import React from "react";
import styled, { keyframes, css } from "styled-components";
import { useSelectorTyped } from "src/store";
import { isNewYearPeriod } from "src/common/utils/isNewYearPeriod";

const balloon = keyframes`
  0%, 50%, 70% {
    opacity: 0;
    transform: translateY(0px);
  }
  80% {
    opacity: 1;
    transform: translateY(-15px);
  }
  90%, 100% {
    opacity: 0;
    transform: translateY(0px);
  }
`;

// <1024px: тот же цикл появления, но без подъёма (translateY убран).
const balloonFlat = keyframes`
  0%, 50%, 70% {
    opacity: 0;
  }
  80% {
    opacity: 1;
  }
  90%, 100% {
    opacity: 0;
  }
`;

const Holidays = styled.h2<{ $visible: boolean }>`
  margin: 0;
  position: absolute;
  /* Якорь — левый край окна, а не правый: плашка растёт вправо и не
     выезжает за левую границу сцены (overflow hidden обрезал «H»). */
  left: -60px;
  white-space: nowrap;
  /* Плашка целиком выше окна, хвостик снизу по центру смотрит на него. */
  top: -105px;
  display: flex;
  z-index: 5;
  font-family: "Mountains of Christmas", cursive;
  font-size: 2em;
  background: #fff;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 2px 2px 1px 1px rgba(0, 0, 0, 0.14);
  opacity: 0;

  ${({ $visible }) =>
    $visible &&
    css`
      animation: ${balloon} 24s ease-in forwards;

      /* <1024px — плашка на 10px ниже и без анимации поднятия/опускания. */
      @media (max-width: 1023px) {
        top: -95px;
        animation-name: ${balloonFlat};
      }
    `}

  &::before {
    position: absolute;
    content: "";
    width: 0;
    height: 0;
    /* Наклонный хвостик, как был, но по центру нижней грани. */
    border-left: 30px solid transparent;
    border-right: 0 solid transparent;
    border-top: 40px solid #fff;
    bottom: -31px;
    left: 75%;
    margin-left: -15px;
    transform: rotateZ(-20deg);
  }
`;

interface HappyHolidaysProps {
  themeLight?: boolean;
}

export const HappyHolidays: React.FC<HappyHolidaysProps> = ({ themeLight }) => {
  const santaShown = useSelectorTyped((state) => state.holidays.santaShown);
  const {
    lang: { happyHolidays },
  } = useSelectorTyped(({ lang }) => lang);
  const showTree = isNewYearPeriod();

  if (themeLight || !santaShown || !showTree) {
    return null;
  }

  return <Holidays $visible={santaShown}>{happyHolidays.text}</Holidays>;
};
