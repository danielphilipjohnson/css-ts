
function toFlatMap(obj: any, path: string[] = [], result: Record<string, string> = {}) {
	for (const [key, value] of Object.entries(obj)) {
		const nextPath = [...path, key.toUpperCase()];
		if (typeof value === "string") {
			result[nextPath.join("_")] = value;
		} else {
			toFlatMap(value, nextPath, result);
		}
	}
	return result;
}
export function generateClassTokenMap(systemTokens: any): string {
	const flat = toFlatMap(systemTokens.COLORS);

	const categories = {
		BACKGROUND: "bg",
		TEXT: "text",
		BORDER: "border",
		RING: "ring",
		OUTLINE: "outline",
		FILL: "fill",
		STROKE: "stroke"
	};

	const result: Record<string, Record<string, string>> = {};

	for (const [type, prefix] of Object.entries(categories)) {
		result[type] = {};
		for (const [key, varName] of Object.entries(flat)) {
			result[type][key] = `${prefix}-[${varName}]`;
		}
	}

	return `
// Auto-generated file — DO NOT EDIT

export const TOKENS = ${JSON.stringify(result, null, 2)};
`.trim();
}
