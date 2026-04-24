export function logTokenSummary(): void {
	const categories = [
		"BACKGROUND",
		"TEXT",
		"BORDER",
		"RING",
		"OUTLINE",
		"FILL",
		"STROKE"
	];

	console.log("\n🎨 TOKENS generated:");
	for (const cat of categories) {
		console.log(`  ✅ ${cat}`);
	}

	console.log(`
💡 Example usage:
  import { TOKENS } from './token-classes';

  <button className={\`\${TOKENS.BACKGROUND.RED_DARK} \${TOKENS.TEXT.RED_LIGHT}\`} />
`);
}
