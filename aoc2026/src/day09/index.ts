import { run } from "../../../scripts/aoc.ts";

const north = 0,
	east = 1,
	south = 2,
	west = 3;
type Trace = { tile: string; ports: number[]; time: number };
const traces: Trace[] = [
	{ tile: "|", ports: [north, south], time: 2 },
	{ tile: "-", ports: [east, west], time: 3 },
	{ tile: "F", ports: [south, east], time: 5 },
	{ tile: "7", ports: [south, west], time: 7 },
	{ tile: "L", ports: [north, east], time: 11 },
	{ tile: "J", ports: [north, west], time: 13 },
];
const obstruction: Trace = { tile: "#", ports: [], time: 0 };
const blocked = [obstruction];
type Rule = (cell: number, trace: Trace) => boolean;

function prune(cells: Trace[][], allowed: Rule): boolean {
	let changed = false;
	for (const [i, options] of cells.entries()) {
		const remaining = options.filter((trace) => allowed(i, trace));
		if (remaining.length === options.length) continue;
		cells[i] = remaining;
		changed = true;
	}
	return changed;
}

function circuitRule(
	cells: Trace[][],
	neighbors: number[][],
): Rule | undefined {
	const parent = cells.map((_, i) => i);
	const size = cells.map(() => 1);
	const traceCount = cells.filter(
		(options) => options[0] !== obstruction,
	).length;
	function root(i: number): number {
		while (parent[i] !== i) {
			parent[i] = parent[parent[i]];
			i = parent[i];
		}
		return i;
	}
	for (const [i, options] of cells.entries()) {
		for (const direction of [east, south]) {
			if (!options.every((trace) => trace.ports.includes(direction))) continue;
			const a = root(i);
			const b = root(neighbors[i][direction]);
			if (a === b) {
				if (size[a] < traceCount) return undefined;
			} else {
				parent[b] = a;
				size[a] += size[b];
			}
		}
	}
	return (i, trace) => {
		if (cells[i].length === 1) return true;
		const [a, b] = trace.ports.map((d) => root(neighbors[i][d]));
		if (a !== b) return true;
		const center = root(i);
		return size[a] + (center === a ? 0 : size[center]) === traceCount;
	};
}

function repair(
	cells: Trace[][],
	neighbors: number[][],
	singleLoop: boolean,
): Trace[][] | undefined {
	const connects: Rule = (i, trace) =>
		neighbors[i].every((adjacent, direction) => {
			const connected = trace.ports.includes(direction);
			const opposite = (direction + 2) % 4;
			return (cells[adjacent] ?? blocked).some(
				(other) => other.ports.includes(opposite) === connected,
			);
		});
	while (true) {
		const changed = prune(cells, connects);
		if (cells.some((options) => options.length === 0)) return undefined;
		if (changed) continue;
		if (!singleLoop) return cells;
		const allowed = circuitRule(cells, neighbors);
		if (!allowed) return undefined;
		if (!prune(cells, allowed)) break;
	}
	let choice = -1;
	for (const [i, options] of cells.entries()) {
		if (
			options.length > 1 &&
			(choice < 0 || options.length < cells[choice].length)
		)
			choice = i;
	}
	if (choice < 0) return cells;
	for (const trace of cells[choice]) {
		const trial = cells.slice();
		trial[choice] = [trace];
		const solved = repair(trial, neighbors, true);
		if (solved) return solved;
	}
	return undefined;
}

function printTime(input: string, singleLoop: boolean): number {
	const rows = input.trim().split(/\r?\n/);
	const width = rows[0].length;
	const cells = [...rows.join("")].map((tile) => {
		if (tile === "#") return blocked;
		return tile === "."
			? traces
			: traces.filter((trace) => trace.tile === tile);
	});
	const neighbors = cells.map((_, i) => [
		i - width,
		i % width === width - 1 ? -1 : i + 1,
		i + width,
		i % width === 0 ? -1 : i - 1,
	]);
	const repaired = repair(cells, neighbors, singleLoop);
	if (!repaired) throw new Error("No repair satisfies the circuit constraints");
	let total = 0;
	for (const [i, options] of repaired.entries()) {
		if (options.length === 1)
			total +=
				options[0].time * (1 + Math.floor(i / width) + 1000 * (i % width));
	}
	return total;
}

export function part1(input: string): number {
	return printTime(input, false);
}

export function part2(input: string): number {
	return printTime(input, true);
}

if (import.meta.main) run(import.meta.url, part1, part2);
