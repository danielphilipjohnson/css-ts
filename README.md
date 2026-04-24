css-to-ts \
  --theme ./theme.css \
  --validate \
  --emit-system \
  --emit-token-classes ./generated/token-classes.ts


export const SYSTEM_TOKENS = {
  COLORS: {
  "PRIMARY": {
    "500": "--color-primary-500",
    "900": "--color-primary-900"
  },
  "NEUTRAL": {
    "100": "--color-neutral-100",
    "500": "--color-neutral-500",
    "900": "--color-neutral-900"
  }
},
  SPACING: {
  "SM": "--spacing-sm",
  "MD": "--spacing-md",
  "LG": "--spacing-lg",
  "XL": "--spacing-xl"
}
};

how do we run over this

@layer components {
  .typography-smallReg { @apply text-[12px] leading-[12px]; }
  .typography-small { @apply text-[14px] leading-6; }
  .typography-regular { @apply text-lg leading-6; }
  .typography-medium { @apply text-lg leading-6 font-bold tracking-[0.1px]; }
  .typography-mediumReg { @apply text-lg leading-6 tracking-[0.1px]; }
  .typography-large { @apply text-[18px] leading-[26px] font-bold tracking-[0.1px]; }
  .typography-largeReg { @apply text-[18px] leading-[26px] tracking-[0.1px]; }
  .typography-titleSmall { @apply text-xl font-bold leading-7; }
  .typography-titleMedium { @apply text-2xl font-bold leading-9; }
  .typography-titleMediumCap { @apply text-2xl font-bold leading-8; }
  .typography-titleLarge { @apply text-3xl font-bold leading-10; }
  .typography-h2 { @apply text-[40px] font-bold leading-[48px]; }
  .typography-h4 { @apply text-[24px] font-bold leading-8; }
}


interface TextFieldProps {
  textStyle?: TypographyVariant;
  ...
}


we have problems with text field

<Component className={cn(`typography-${textStyle}`, className)}>
  {children}
</Component>





@layer components {
  .btn {
    @apply inline-flex items-center justify-center rounded-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50;
  }

  .btn-default {
    @apply bg-primary text-primary-foreground hover:bg-pink-600;
  }

  .btn-outline {
    @apply border border-input bg-background hover:bg-accent hover:text-accent-foreground text-darkblue;
  }

  .btn-sm {
    @apply h-[24px] px-4 text-sm;
  }

  .btn-lg {
    @apply h-[48px] px-8;
  }

  /* ...other variants */
}








font size mapping 
export const fontSizeClassNames = {
  sm: "text-sm",
  base: "text-base",
  md: "text-md",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
} as const;

export type FontSizeClassName = keyof typeof fontSizeClassNames;


<div className={cn(SYSTEM_TOKENS.COLORS.PRIMARY[500].bg, "p-2", "rounded")} />



import { cva } from "class-variance-authority";

export const buttonStyles = {
  default: "bg-primary text-primary-foreground hover:bg-pink-600",
  destructive:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  outline:
    "border border-input bg-background hover:bg-accent hover:text-accent-foreground text-darkblue",
  outlineV2: "border border-dark-grey hover:bg-accent w-full text-dark-grey",
  outlinePink:
    "text-primary border border-primary hover:bg-primary hover:text-white",
  outlinePinkV2:
    "border border-primary hover:bg-primary hover:text-white w-full",
  secondary: "bg-secondary text-secondary-foreground text-white w-full",
  darkGrey: "bg-dark-grey text-white  w-full",
  ghost: "hover:bg-accent hover:text-accent-foreground w-full",
  link: "text-primary underline-offset-4 hover:underline",
  primary: "bg-primary text-white w-full",
  "alert-danger": "bg-alert text-white w-full",
} as const;

export const buttonSizes = {
  default: "h-[32px] px-6 py-0",
  xs: "h-7 px-2",
  sm: "h-[24px] px-4 text-sm",
  md: "h-[32px]",
  lg: "h-[48px] px-8",
  xl: "h-[58px] font-bold text-xl",
  icon: "h-9 w-10",
} as const;

export type ButtonVariant = keyof typeof buttonStyles;
export type ButtonSize = keyof typeof buttonSizes;

export const buttonBaseStyles =
  "inline-flex items-center justify-center rounded-lg font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export const buttonVariants = cva(buttonBaseStyles, {
  variants: {
    variant: buttonStyles,
    size: buttonSizes,
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export const buttonSkeletonVariants = cva("rounded-lg", {
  variants: {
    size: {
      default: "h-[32px] w-[96px]",
      xs: "h-7",
      sm: "h-[24px]",
      md: "h-[32px]",
      lg: "h-[48px]",
      xl: "h-[58px]",
      icon: "h-9 w-10",
    },
  },
  defaultVariants: {
    size: "default",
  },
});



another way
---

### ✅ Use `@layer components` when:

* You want **semantic, reusable class names** (`.typography-titleLarge`)
* You want to **reduce payload size** (Tailwind generates classes only once)
* You're aiming for **CSS-in-CSS** organization, similar to design tokens
* You're using **static or theme-driven values** that don't need dynamic switching

### ✅ Use `cva` when:

* You want to build **dynamic, runtime-composable variants** (like a `<Text>` component that switches style based on `size="large"`)
* You want to **co-locate logic** inside components
* You need **compound variants** (e.g., `size=large` + `weight=bold`)
* You want **type safety** and centralized config for variants

---

### ✅ Best Practice (hybrid):

1. **Define styles via `@layer components`**:

   ```css
   .typography-titleLarge { @apply text-3xl font-bold leading-10; }
   ```

2. **Reference them in your design system with `cva` or enums**:

   ```ts
   export const textVariants = {
     titleLarge: "typography-titleLarge",
     titleMedium: "typography-titleMedium",
     // ...
   } as const;
   ```

3. **Use in a `cva` or wrapper component**:

   ```ts
   import { cva } from "class-variance-authority";

   export const textStyles = cva("", {
     variants: {
       variant: textVariants,
     },
     defaultVariants: {
       variant: "regular",
     },
   });
   ```

---

### 🚀 Summary

If you're building a token-based system, keeping styles in `@layer components` and mapping them via `cva` or constants gives you:

* **Fast runtime**
* **Strong typing**
* **Tailwind’s power with structured components**

Would you like me to generate a `typographyVariants.ts` type-safe map for those CSS classes?


look at this https://github.com/rewindui/rewindui/tree/main/packages
https://dev.to/webdevlapani/cva-vs-tailwind-variants-choosing-the-right-tool-for-your-design-system-12am