import { run } from "../../../scripts/aoc.ts";

const colors = "roygbv";

function step(from: number, to: number): number {
	return to > from ? to - from : to - from + colors.length;
}

export function part1(input: string): number {
	let distance = 0;
	let current = 0;
	for (const color of input.trim()) {
		const next = colors.indexOf(color);
		distance += step(current, next);
		current = next;
	}
	return distance;
}

export function part2(input: string): number {
	const remaining = Array<number>(colors.length).fill(0);
	for (const color of input.trim()) remaining[colors.indexOf(color)]++;

	let distance = 0;
	let current = 0;
	for (let offset = 0; offset < colors.length; offset++) {
		const next = (colors.length - offset) % colors.length;
		const count = remaining[next];
		if (count === 0) continue;
		distance += step(current, next) + (count - 1) * colors.length;
		current = next;
	}
	return distance;
}

if (import.meta.main) run(import.meta.url, part1, part2);
