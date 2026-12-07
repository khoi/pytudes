import { run } from "../../../scripts/aoc.ts";

type Equation = {
	coefficients: Map<string, bigint>;
	x: bigint;
	y: bigint;
};

function addTerm(row: Equation, name: string, amount: bigint) {
	const value = (row.coefficients.get(name) ?? 0n) + amount;
	if (value === 0n) row.coefficients.delete(name);
	else row.coefficients.set(name, value);
}

function equation(line: string): Equation {
	const [name, , kind, first, source, second] = line.split(" ");
	const row: Equation = { coefficients: new Map(), x: 0n, y: 0n };
	if (kind === "between") {
		addTerm(row, name, 2n);
		addTerm(row, first, -1n);
		addTerm(row, second, -1n);
	} else {
		const absolute = kind === "at";
		[row.x, row.y] = (absolute ? first : kind).split(",").map(BigInt);
		addTerm(row, name, 1n);
		if (!absolute) addTerm(row, source, -1n);
	}
	return row;
}

function gcd(a: bigint, b: bigint): bigint {
	while (b !== 0n) [a, b] = [b, a % b];
	return a < 0n ? -a : a;
}

function eliminate(row: Equation, basis: Equation, pivot: string) {
	const a = row.coefficients.get(pivot)!;
	const b = basis.coefficients.get(pivot)!;
	const divisor = gcd(a, b);
	const rowFactor = b / divisor;
	const basisFactor = a / divisor;
	for (const [key, value] of row.coefficients)
		row.coefficients.set(key, value * rowFactor);
	for (const [key, value] of basis.coefficients)
		addTerm(row, key, -value * basisFactor);
	row.x = row.x * rowFactor - basis.x * basisFactor;
	row.y = row.y * rowFactor - basis.y * basisFactor;
}

function coordinate(value: bigint, scale: bigint): string {
	const divisor = gcd(value, scale);
	const numerator = value / divisor;
	const denominator = scale / divisor;
	if (denominator === 1n || denominator === -1n)
		return String(numerator / denominator);
	return String(Number(numerator) / Number(denominator));
}

function locate(input: string, target: string): string {
	const basis = new Map<string, Equation>();
	for (const line of input.trim().split(/\r?\n/)) {
		const row = equation(line);
		while (row.coefficients.size) {
			const pivot = [...row.coefficients.keys()]
				.filter((name) => name !== target)
				.sort()[0];
			if (!pivot) {
				const scale = row.coefficients.get(target)!;
				return [coordinate(row.x, scale), coordinate(row.y, scale)].join(",");
			}
			const previous = basis.get(pivot);
			if (!previous) {
				basis.set(pivot, row);
				break;
			}
			eliminate(row, previous, pivot);
		}
	}
	throw new Error(`Cannot locate ${target}`);
}

export function part1(input: string): string {
	return locate(input, "SHOVEL");
}

export function part2(input: string): string {
	return locate(input, "X");
}

if (import.meta.main) run(import.meta.url, part1, part2);
