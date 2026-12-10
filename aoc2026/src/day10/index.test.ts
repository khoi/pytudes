import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;

test("minimizes individual instructions for each region", () => {
	expect(sample.split("\n\n").map(part1)).toEqual([28n, 36n, 48n]);
	expect(part1(sample)).toBe(48384n);
});

test("minimizes broadcast instructions while shelters remain traversable", () => {
	expect(sample.split("\n\n").map(part2)).toEqual([21n, 16n, 34n]);
	expect(part2(sample)).toBe(11424n);
});

test("robots in one corridor can follow each other into shelters", () => {
	const corridor = "@@.SS";
	expect(part1(corridor)).toBe(6n);
	expect(part2(corridor)).toBe(3n);
});

test("a stopped robot blocks the robots behind it", () => {
	expect(() => part2("@@@S.S.S")).toThrow(
		"Shelters cannot be reached together",
	);
});
