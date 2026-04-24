import fs from "fs";
import path from "path";

const outDir = "generated";

// 🔹 STEP 1: Group the flat CSS tokens into structured buckets
export function groupTokens(tokens: Record<string, string>) {
	const colors: Record<string, Record<string, string>> = {};
	const spacing: Record<string, string> = {};
	const fontSize: Record<string, string> = {}; // ✅ Move here

	for (const [key, value] of Object.entries(tokens)) {
		if (key.startsWith("--color-")) {
			const parts = key.replace("--color-", "").split("-");
			const group = parts[0].toUpperCase();
			const shade = parts[1];
			if (!colors[group]) colors[group] = {};
			colors[group][shade] = key;
		}

		if (key.startsWith("--spacing-")) {
			const size = key.replace("--spacing-", "").toUpperCase();
			spacing[size] = key;
		}

		if (key.startsWith("--text-")) {
			const size = key.replace("--text-", "");
			fontSize[size] = key;
		}
	}

	return { colors, spacing, fontSize };
}



// 🔹 STEP 2: Emit the token structure and types into disk
export function generateSystemTokens(flatTokens: Record<string, string>) {
	const { colors, spacing, fontSize } = groupTokens(flatTokens);

	emitCssValues(flatTokens);
	emitSystemTokens(colors, spacing);
	emitTypes(colors, spacing, fontSize);
}


// 🔹 STEP 3a: Write flat token values
function emitCssValues(tokens: Record<string, string>) {
	const content = `export const cssValues = ${JSON.stringify(tokens, null, 2)};`;
	fs.writeFileSync(path.join(outDir, "cssValues.ts"), content, "utf-8");
}

// 🔹 STEP 3b: Write structured systemTokens object
function emitSystemTokens(colors: any, spacing: any) {
	const content = `
export const SYSTEM_TOKENS = {
  COLORS: ${JSON.stringify(colors, null, 2)},
  SPACING: ${JSON.stringify(spacing, null, 2)}
};
`.trim();

	fs.writeFileSync(path.join(outDir, "systemTokens.ts"), content, "utf-8");
}

function emitTypes(colors: Record<string, Record<string, string>>, spacing: Record<string, string>, fontSize: Record<string, string>) {
	const colorValues = Object.values(colors).flatMap(group => Object.values(group));
	const spacingValues = Object.values(spacing);
	

	const colorType = `export type TColor = ${colorValues.map(v => `"${v}"`).join(" | ")};`;
	const spacingType = `export type TSpacing = ${spacingValues.map(v => `"${v}"`).join(" | ")};`;

	const spacingMap = `
export type TSpacingMap = {
${Object.entries(spacing).map(([key, val]) => `  ${key}: "${val}";`).join("\n")}
};`.trim();

	const colorMap = `
export type TColorMap = {
  COLOR: {
${Object.entries(colors).map(([group, shades]) => {
		return `    ${group.toUpperCase()}: {\n${Object.entries(shades).map(([shade, value]) =>
			`      ${shade}: {
        variable: "${value}";
        bg: "bg-[${value}]";
        text: "text-[${value}]";
        border: "border-[${value}]";
      };`
		).join("\n")}\n    }`;
	}).join(",\n")}
  };
};`.trim();

	const fontSizeValues = Object.values(fontSize);

	const fontSizeType = `export type TFontSize = ${fontSizeValues.map(v => `"${v}"`).join(" | ")};`;

	const fontSizeMap = `
export type TFontSizeMap = {
${Object.entries(fontSize).map(
		([key, val]) => `  ${JSON.stringify(key)}: "text-[${val}]";`
	).join("\n")}
};
`.trim();


	const interfaceBlock = `
export interface ISystemTokens {
  COLORS: TColorMap;
  SPACING: TSpacingMap;
}`.trim();

	const final = [
		colorType,
		spacingType,
		spacingMap,
		fontSizeType,
		fontSizeMap,
		colorMap,
		interfaceBlock
	].join("\n\n");
	fs.writeFileSync(path.join(outDir, "types.ts"), final, "utf-8");
}


