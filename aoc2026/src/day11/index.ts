import { run } from "../../../scripts/aoc.ts";

const item = 2026n;

type Instruction = {
	operand: bigint;
	split?: bigint;
	apply: (acc: bigint) => bigint;
};

function parse(line: string): Instruction {
	const pattern =
		/^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/;
	const match = pattern.exec(line);
	if (!match) throw new Error("Invalid warehouse instruction");
	const [, addition, reflection, comparison, limit] = match;
	const operand = BigInt(addition ?? reflection);
	const split =
		limit === undefined
			? undefined
			: BigInt(limit) + (comparison === ">" ? 1n : 0n);
	return {
		operand,
		split,
		apply(acc) {
			if (split !== undefined && acc < split !== (comparison === "<"))
				return acc;
			return addition === undefined ? operand - acc : acc + operand;
		},
	};
}

function program(input: string): Instruction[] {
	return input.trim().split(/\r?\n/).map(parse);
}

export function part1(input: string): bigint {
	return program(input).reduce(
		(acc, instruction) => instruction.apply(acc),
		item,
	);
}

type Span = { start: bigint; end: bigint; count: bigint };

function advance(spans: Span[], { split, apply }: Instruction): Span[] {
	const changes = new Map<bigint, bigint>();
	function record(start: bigint, end: bigint, count: bigint) {
		const first = apply(start);
		const last = apply(end - 1n);
		const lower = first < last ? first : last;
		const upper = (first < last ? last : first) + 1n;
		changes.set(lower, (changes.get(lower) ?? 0n) + count);
		changes.set(upper, (changes.get(upper) ?? 0n) - count);
	}
	for (const { start, end, count } of spans) {
		if (split !== undefined && start < split && split < end) {
			record(start, split, count);
			record(split, end, count);
		} else {
			record(start, end, count);
		}
	}
	const output: Span[] = [];
	let count = 0n;
	let start = 0n;
	for (const [end, change] of [...changes].sort(([a], [b]) => Number(a - b))) {
		if (change === 0n) continue;
		if (count > 0n) output.push({ start, end, count });
		count += change;
		start = end;
	}
	return output;
}

export function part2(input: string): bigint {
	const instructions = program(input);
	const maxMagnitude = instructions.reduce(
		(bound, { operand }) => bound + (operand < 0n ? -operand : operand),
		item,
	);
	const initial = [{ start: -maxMagnitude, end: maxMagnitude + 1n, count: 1n }];
	const result = instructions.reduce(advance, initial);
	return (
		result.find(({ start, end }) => start <= item && item < end)?.count ?? 0n
	);
}

if (import.meta.main) run(import.meta.url, part1, part2);
