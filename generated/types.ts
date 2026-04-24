export type TColor = "--color-primary-500" | "--color-primary-900" | "--color-neutral-100" | "--color-neutral-500" | "--color-neutral-900";

export type TSpacing = "--spacing-sm" | "--spacing-md" | "--spacing-lg" | "--spacing-xl";

export type TSpacingMap = {
  SM: "--spacing-sm";
  MD: "--spacing-md";
  LG: "--spacing-lg";
  XL: "--spacing-xl";
};

export type TFontSize = "--text-sm" | "--text-2xl";

export type TFontSizeMap = {
  "sm": "text-[--text-sm]";
  "2xl": "text-[--text-2xl]";
};

export type TColorMap = {
  COLOR: {
    PRIMARY: {
      500: {
        variable: "--color-primary-500";
        bg: "bg-[--color-primary-500]";
        text: "text-[--color-primary-500]";
        border: "border-[--color-primary-500]";
      };
      900: {
        variable: "--color-primary-900";
        bg: "bg-[--color-primary-900]";
        text: "text-[--color-primary-900]";
        border: "border-[--color-primary-900]";
      };
    },
    NEUTRAL: {
      100: {
        variable: "--color-neutral-100";
        bg: "bg-[--color-neutral-100]";
        text: "text-[--color-neutral-100]";
        border: "border-[--color-neutral-100]";
      };
      500: {
        variable: "--color-neutral-500";
        bg: "bg-[--color-neutral-500]";
        text: "text-[--color-neutral-500]";
        border: "border-[--color-neutral-500]";
      };
      900: {
        variable: "--color-neutral-900";
        bg: "bg-[--color-neutral-900]";
        text: "text-[--color-neutral-900]";
        border: "border-[--color-neutral-900]";
      };
    }
  };
};

export interface ISystemTokens {
  COLORS: TColorMap;
  SPACING: TSpacingMap;
}