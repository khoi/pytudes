import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = "7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3";

test("finds the center from undirected connections", () => {
	expect(part1(sample)).toBe(6);
});

test("orients the grid using three reference lights", () => {
	expect(
		part2(
			sample,
			[
				[11, 20],
				[10, 22],
				[12, 20],
			],
			7,
		),
	).toBe("12,22");
});
