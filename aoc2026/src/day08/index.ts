import { run } from "../../../scripts/aoc.ts";

function triangular(step: bigint): bigint {
	return (step * (step + 1n)) / 2n;
}

function stepContaining(offset: bigint): bigint {
	let low = 1n;
	let high = offset + 1n;
	while (low < high) {
		const mid = (low + high) / 2n;
		if (triangular(mid) <= offset) low = mid + 1n;
		else high = mid;
	}
	return low;
}

function letterAt(seed: string, index: bigint): string {
	if (seed.length === 1) return seed;
	const seedLength = BigInt(seed.length);
	while (index >= seedLength) {
		const offset = index - seedLength;
		const step = stepContaining(offset);
		const offsetInCopy = offset - triangular(step - 1n);
		const lastSourceIndex = 2n * (step - 1n);
		index = lastSourceIndex - offsetInCopy;
	}
	return seed[Number(index)];
}

function readPassword(input: string, shift: bigint): string {
	const [seed, start, length] = input
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split(": ")[1]);
	const first = BigInt(start) - 1n + shift;
	return Array.from({ length: Number(length) }, (_, i) =>
		letterAt(seed, first + BigInt(i)),
	).join("");
}

export function part1(input: string): string {
	return readPassword(input, 0n);
}

export function part2(input: string): string {
	return readPassword(input, 100_000_000_000_000n);
}

if (import.meta.main) run(import.meta.url, part1, part2);
