import { run } from "../../../scripts/aoc.ts";

function countSquares(input: string, allowRotation: boolean): number {
	const rows = input.trim().split(/\r?\n/);
	const trees: { x: number; y: number }[] = [];
	for (const [y, row] of rows.entries()) {
		for (let x = 0; x < row.length; x++) {
			if (row[x] === "#") trees.push({ x, y });
		}
	}

	let squares = 0;
	for (const [i, start] of trees.entries()) {
		for (let j = i + 1; j < trees.length; j++) {
			const end = trees[j];
			const dy = end.y - start.y;
			if (!allowRotation && dy > 0) break;
			const dx = end.x - start.x;
			if (dx <= 0) continue;
			if (
				rows[start.y + dx]?.[start.x - dy] === "#" &&
				rows[end.y + dx]?.[end.x - dy] === "#"
			)
				squares++;
		}
	}
	return squares;
}

export function part1(input: string): number {
	return countSquares(input, false);
}

export function part2(input: string): number {
	return countSquares(input, true);
}

if (import.meta.main) run(import.meta.url, part1, part2);
