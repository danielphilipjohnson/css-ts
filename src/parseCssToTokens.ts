import fs from "fs";

export function parseThemeCss(path: string): Record<string, string> {
	const raw = fs.readFileSync(path, "utf-8");

	const themeBlock = raw.match(/@theme\s*{([^}]+)}/s);
	if (!themeBlock) {
		throw new Error("No @theme block found in CSS");
	}

	const body = themeBlock[1];
	const lines = body.split(";").map(line => line.trim()).filter(Boolean);

	const tokens: Record<string, string> = {};

	for (const line of lines) {
		const match = line.match(/^--([a-zA-Z0-9-_]+):\s*(.+)$/);
		if (match) {
			const [, name, value] = match;
			tokens[`--${name}`] = value;
		}
	}

	return tokens;
}
