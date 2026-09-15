import styled from "styled-components";

// Знак бренда «LYAK⊙WAY»: вместо «O» — шестиугольное кольцо (путь к
// совершенству) со стрелкой вверх (рост, AI). Кольцо рисуется цветом текста
// (stroke=currentColor), стрелка — акцентным правилом ниже, поэтому знак
// живёт в обеих темах без отдельных файлов. Буквы — белые.
export const Brand = styled.p`
  display: inline-flex;
  align-items: center;
  margin: 0 0 8px;
  color: #ffffff;
  font-family: "Exo 2", sans-serif;
  /* <580px — компактный размер (крупный 18px только с 580px). */
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;

  /* Знак стоит на месте «O», поэтому по бокам — только межбуквенный зазор
     (letter-spacing уже добавлен после «K» и после знака).
     Сам знак — one-path silhouette с fill=currentColor: красится этим color. */
  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-right: 1px;
  }

  @media (min-width: 580px) {
    margin-bottom: 10px;
    font-size: 18px;
    letter-spacing: 2.8px;

    svg {
      width: 32px;
      height: 32px;
    }
  }
`;
