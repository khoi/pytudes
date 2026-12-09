import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = `...#..
......
F...F.
L..7..
......
...#..`;

const large = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;

test("times the deduced traces", () => {
	expect(part1(sample)).toBe(290521);
	expect(part1("F-7\n|#|\nL-J")).toBe(50104);
	expect(part1(large)).toBe(1853455);
});

test("times the single closed circuit", () => {
	expect(part2(sample)).toBe(662985);
	expect(part2(large)).toBe(2663193);
});

test("finds one of the six circuits on a blank four-by-four board", () => {
	const times = [136253, 141244, 141266, 166253, 180320, 190318];
	expect(times).toContain(part2("....\n....\n....\n...."));
});

test("rejects two closed loops on the same board", () => {
	expect(() => part2("F7F7\nLJLJ")).toThrow();
});
