import { run } from "../../../scripts/aoc.ts";
import { PriorityQueue } from "../../../scripts/priority-queue.ts";

function parseRegion(input: string) {
	const rows = input.split("\n");
	const width = rows[0].length;
	const tiles = rows.join("");
	const robots: number[] = [];
	const shelters: number[] = [];
	const moves = Array.from(tiles, (tile, cell) => {
		if (tile === "@") robots.push(cell);
		if (tile === "S") shelters.push(cell);
		const left = cell % width === 0 ? cell : cell - 1;
		const right = cell % width === width - 1 ? cell : cell + 1;
		return [cell - width, left, cell + width, right].map((next) =>
			tiles[next] && tiles[next] !== "#" ? next : cell,
		);
	});
	return { robots, shelters, moves };
}

type Region = ReturnType<typeof parseRegion>;

function distances({ moves }: Region, sources: number[]): number[] {
	const queue = [...sources];
	const distance = Array<number>(moves.length).fill(Infinity);
	for (const cell of sources) distance[cell] = 0;
	for (let i = 0; i < queue.length; i++) {
		const cell = queue[i];
		for (const next of moves[cell]) {
			if (distance[next] !== Infinity) continue;
			distance[next] = distance[cell] + 1;
			queue.push(next);
		}
	}
	return distance;
}

function individual(region: Region): number {
	const costs = region.robots.map((start) => distances(region, [start]));
	const memo = new Map<bigint, number>();
	function assign(robot: number, used: bigint): number {
		if (robot === costs.length) return 0;
		const cached = memo.get(used);
		if (cached !== undefined) return cached;
		let best = Infinity;
		for (const [i, shelter] of region.shelters.entries()) {
			const bit = 1n << BigInt(i);
			const cost = costs[robot][shelter];
			if (used & bit || cost === Infinity) continue;
			best = Math.min(best, cost + assign(robot + 1, used | bit));
		}
		memo.set(used, best);
		return best;
	}
	return assign(0, 0n);
}

function advance(
	robots: number[],
	moves: number[][],
	direction: number,
): number[] {
	const occupied = new Set<number>();
	for (let i = 0; i < robots.length; i++) {
		const cell = robots[direction < 2 ? i : robots.length - 1 - i];
		const next = moves[cell][direction];
		occupied.add(occupied.has(next) ? cell : next);
	}
	return [...occupied].sort((a, b) => a - b);
}

type State = { robots: number[]; steps: number; estimate: number };

function broadcast(region: Region): number {
	const nearest = distances(region, region.shelters);
	const remaining = (robots: number[]) =>
		Math.max(...robots.map((p) => nearest[p]));
	const queue = new PriorityQueue<State>(
		(a, b) => a.estimate - b.estimate || b.steps - a.steps,
	);
	const best = new Map([[region.robots.join(","), 0]]);
	queue.push({
		robots: region.robots,
		steps: 0,
		estimate: remaining(region.robots),
	});
	while (queue.size) {
		const { robots, steps, estimate } = queue.pop();
		if (best.get(robots.join(",")) !== steps) continue;
		if (estimate === steps) return steps;
		for (let d = 0; d < 4; d++) {
			const next = advance(robots, region.moves, d);
			const key = next.join(",");
			const nextSteps = steps + 1;
			if ((best.get(key) ?? Infinity) <= nextSteps) continue;
			best.set(key, nextSteps);
			queue.push({
				robots: next,
				steps: nextSteps,
				estimate: nextSteps + remaining(next),
			});
		}
	}
	throw new Error("Shelters cannot be reached together");
}

function product(input: string, solve: (region: Region) => number): bigint {
	return input
		.trim()
		.replaceAll("\r", "")
		.split(/\n\s*\n/)
		.reduce((total, group) => total * BigInt(solve(parseRegion(group))), 1n);
}

export function part1(input: string): bigint {
	return product(input, individual);
}

export function part2(input: string): bigint {
	return product(input, broadcast);
}

if (import.meta.main) run(import.meta.url, part1, part2);
