import type { BigNumber } from "../lib/doubling";

type BigNumberTextProps = {
  value: BigNumber;
};

// A number with an optional power of ten and words around it: «≈ 1,2 × 10¹⁸», «3 × the age of the Universe».
export const BigNumberText = ({ value }: BigNumberTextProps) => {
  return (
    <>
      {value.before}
      {value.text}
      {value.exponent === undefined ? null : <sup>{value.exponent}</sup>}
      {value.after}
    </>
  );
};
