#!/usr/bin/env ts-node

import { parseThemeCss } from "./parseCssToTokens";
import { groupTokens, generateSystemTokens } from "./generateSystemTokens";
import { generateClassTokenMap } from "./generateClassTokens";
import { validateTokenNamespaces } from "./validateNamespaces";
import { writeFileSync } from "fs";
import path from "path";
import { program } from "commander";
import { logTokenSummary } from "./logSummary";

program
	.option("--theme <path>", "Input theme.css file")
	.option("--validate", "Validate token namespaces")
	.option("--strict", "Fail validation on bad namespaces")
	.option("--emit-system", "Generate system tokens and types")
	.option("--emit-token-classes <path>", "Generate Tailwind class helpers")
	.option("--dry-run", "Preview output without writing files");

program.parse();
const options = program.opts();

// 1. Read CSS tokens once (if needed)
let parsedTokens: Record<string, string> | null = null;
if (options.theme) {
	parsedTokens = parseThemeCss(options.theme);
}

// 2. Validate token namespaces
if (options.validate && parsedTokens) {
	validateTokenNamespaces(parsedTokens, options.strict);
}

// 3. Generate system tokens and types
if (options.emitSystem && parsedTokens) {
	generateSystemTokens(parsedTokens);
}

// 4. Generate Tailwind class helpers
if (options.emitTokenClasses && parsedTokens) {
	const { colors, spacing } = groupTokens(parsedTokens);
	const systemTokens = { COLORS: colors, SPACING: spacing };

	const content = generateClassTokenMap(systemTokens);

	if (options.dryRun) {
		console.log("\n🧪 DRY RUN — TOKENS preview:\n");
		console.log(content);
		console.log("\n✅ No files written.");
	} else {
		const outPath = path.resolve(options.emitTokenClasses);
		writeFileSync(outPath, content, "utf-8");
		console.log(`\n✅ Class helpers written to ${outPath}`);
	}

	logTokenSummary();
}
