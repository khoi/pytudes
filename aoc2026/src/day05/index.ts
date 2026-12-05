import { run } from "../../../scripts/aoc.ts";

type Button = (value: bigint) => bigint;

function parseButton(label: string): Button {
	if (label === "oct") return (value) => BigInt(value.toString(8));
	if (label === "bksp") return (value) => value / 10n;
	if (label.includes("->")) {
		const [from, to] = label.split("->");
		return (value) => BigInt(value.toString().replaceAll(from, to));
	}
	if (label.startsWith("*")) {
		const factor = BigInt(label.slice(1));
		return (value) => value * factor;
	}
	if (label.startsWith("/")) {
		const divisor = BigInt(label.slice(1));
		return (value) => value / divisor;
	}
	const suffix = BigInt(label);
	const scale = 10n ** BigInt(label.length);
	return (value) => value * scale + suffix;
}

function buttons(input: string): Button[] {
	return [...input.matchAll(/\[([^\]]+)\]/g)].map((match) =>
		parseButton(match[1]),
	);
}

function sumReachable(
	input: string,
	maxPresses: number,
	maxDisplay?: bigint,
): bigint {
	const keys = buttons(input);
	const seen = new Set([0n]);
	let frontier = [0n];
	for (let i = 0; i < maxPresses && frontier.length; i++) {
		const next: bigint[] = [];
		for (const value of frontier) {
			for (const press of keys) {
				const result = press(value);
				if (
					(maxDisplay !== undefined && result > maxDisplay) ||
					seen.has(result)
				)
					continue;
				seen.add(result);
				next.push(result);
			}
		}
		frontier = next;
	}
	let sum = 0n;
	for (const value of seen) sum += value;
	return sum;
}

export function part1(input: string): bigint {
	return sumReachable(input, 3);
}

export function part2(input: string): bigint {
	return sumReachable(input, Infinity, 9999n);
}

if (import.meta.main) run(import.meta.url, part1, part2);
