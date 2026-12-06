import { run } from "../../../scripts/aoc.ts";

type Grid = Map<number, Set<number>>;
type Point = readonly [number, number];

function wiring(input: string): Grid {
	const grid: Grid = new Map();
	function connect(from: number, to: number) {
		const neighbors = grid.get(from) ?? new Set<number>();
		neighbors.add(to);
		grid.set(from, neighbors);
	}
	for (const line of input.trim().split(/\r?\n/)) {
		const [from, others] = line.split("-");
		const light = Number(from);
		for (const neighbor of others.split(",").map(Number)) {
			connect(light, neighbor);
			connect(neighbor, light);
		}
	}
	return grid;
}

function distances(grid: Grid, start: number): Map<number, number> {
	const distance = new Map([[start, 0]]);
	const queue = [start];
	for (let i = 0; i < queue.length; i++) {
		const light = queue[i];
		for (const neighbor of grid.get(light)!) {
			if (distance.has(neighbor)) continue;
			distance.set(neighbor, distance.get(light)! + 1);
			queue.push(neighbor);
		}
	}
	return distance;
}

function layout(input: string): Map<number, Point> {
	const grid = wiring(input);
	const corners = [...grid.keys()].filter((id) => grid.get(id)!.size === 2);
	const edgeLength = Math.sqrt(grid.size) - 1;
	const fromOrigin = distances(grid, corners[0]);
	const adjacent = corners.find((id) => fromOrigin.get(id) === edgeLength)!;
	const fromAdjacent = distances(grid, adjacent);
	const points = new Map<number, Point>();
	for (const [id, distance] of fromOrigin) {
		const x = (distance - fromAdjacent.get(id)! + edgeLength) / 2;
		points.set(id, [x, distance - x]);
	}
	return points;
}

export function part1(input: string): number {
	const points = layout(input);
	const mid = (Math.sqrt(points.size) - 1) / 2;
	for (const [id, [x, y]] of points) {
		if (x === mid && y === mid) return id;
	}
	throw new Error("Grid has no center light");
}

export function part2(
	input: string,
	anchors: readonly Point[] = [
		[47, 30],
		[29, 59],
		[56, 35],
	],
	target = 2026,
): string {
	const points = layout(input);
	const origin = points.get(1)!;
	for (const axis of [0, 1]) {
		for (const sx of [-1, 1]) {
			for (const sy of [-1, 1]) {
				function orient(id: number): Point {
					const point = points.get(id)!;
					return [
						anchors[0][0] + sx * (point[axis] - origin[axis]),
						anchors[0][1] + sy * (point[1 - axis] - origin[1 - axis]),
					];
				}
				if (
					anchors.every(([x, y], index) => {
						const [px, py] = orient(index + 1);
						return x === px && y === py;
					})
				)
					return orient(target).join(",");
			}
		}
	}
	throw new Error("Reference lights do not match any grid orientation");
}

if (import.meta.main) run(import.meta.url, part1, part2);
