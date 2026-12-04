import { run } from "../../../scripts/aoc.ts";

function canPrint(barcode: string, period: number): boolean {
	for (let slot = 0; slot < period && slot + period < barcode.length; slot++) {
		let color = "?";
		for (let i = slot; i < barcode.length; i += period) {
			const observed = barcode[i];
			if (observed === "?") continue;
			if (color !== "?" && color !== observed) return false;
			color = observed;
		}
	}
	return true;
}

function shortestProgram(barcode: string): number {
	for (let period = 1; period < barcode.length; period++) {
		if (canPrint(barcode, period)) return period;
	}
	return barcode.length;
}

export function part1(input: string): number {
	return input
		.trim()
		.split(/\s+/)
		.reduce((sum, barcode) => sum + shortestProgram(barcode), 0);
}

export function part2(input: string): number {
	return shortestProgram(input.replace(/\s/g, ""));
}

if (import.meta.main) run(import.meta.url, part1, part2);
