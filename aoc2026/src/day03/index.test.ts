import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

test("counts overlapping grid-aligned squares at every scale", () => {
	expect(part1("#..#...\n.......\n.......\n#..#...")).toBe(1);
	expect(part1("#.#.#\n.....\n#.#.#\n.....\n#.#.#")).toBe(5);
	expect(part1(Array(5).fill("#####").join("\n"))).toBe(30);
});

test("counts each tilted square once, including squares that touch the boundary", () => {
	const tilted = ".#...\n....#\n.....\n#....\n...#.";
	expect(part1(tilted)).toBe(0);
	expect(part2(tilted)).toBe(1);
	expect(part2("#.###\n.##.#\n##.##\n.#.#.\n.##.#")).toBe(5);
	expect(part2(Array(7).fill("#######").join("\n"))).toBe(196);
});
