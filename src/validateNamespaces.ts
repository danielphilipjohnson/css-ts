const ALLOWED_NAMESPACES = [
	"--color-", "--font-", "--text-", "--font-weight-", "--tracking-",
	"--leading-", "--breakpoint-", "--container-", "--spacing-",
	"--radius-", "--shadow-", "--inset-shadow-", "--drop-shadow-",
	"--blur-", "--perspective-", "--aspect-", "--ease-", "--animate-"
];

// ❌ No import at all
export function validateTokenNamespaces(
	tokenMap: Record<string, string>,
	strict: boolean = false
): void {
	const tokens = Object.keys(tokenMap);

	const invalid = tokens.filter(
		(token) => !ALLOWED_NAMESPACES.some((ns) => token.startsWith(ns))
	);

	if (invalid.length > 0) {
		console.warn("⚠️ Invalid namespace tokens detected:");
		for (const token of invalid) {
			console.warn(`  - ${token}`);
		}

		if (strict) {
			console.error("❌ Validation failed in strict mode.");
			process.exit(1);
		}
	} else {
		console.log("✅ All token namespaces are valid.");
	}
}
