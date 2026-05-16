export function assertNever(value: never): never { throw new Error(`Unexpected value: ${String(value)}`); }
export function stableJsonHashInput(value: unknown): string { return JSON.stringify(value, Object.keys(value as object).sort()); }
