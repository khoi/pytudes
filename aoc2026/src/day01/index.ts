import { run } from "../../../scripts/aoc.ts";

function idsByFrequency(input: string): number[] {
	const counts = new Map<number, number>();
	for (const id of input.trim().split(/\s+/).map(Number)) {
		counts.set(id, (counts.get(id) ?? 0) + 1);
	}
	return [...counts].sort((a, b) => a[1] - b[1]).map(([id]) => id);
}

const product = (ids: number[]) => ids.reduce((total, id) => total * id, 1);

export function part1(input: string): number {
	return product(idsByFrequency(input).slice(-3));
}

export function part2(input: string): number {
	return product(idsByFrequency(input).slice(0, 3));
}

if (import.meta.main) run(import.meta.url, part1, part2);
