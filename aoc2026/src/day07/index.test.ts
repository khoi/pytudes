import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

test("locates the shovel", () => {
	expect(part1(sample)).toBe("10185,13797");
});

test("locates X by working backwards from a midpoint and an offset", () => {
	const input = `B is +5,-2 from X
M is between A and B
A is at 1,3
M is at 4,8`;
	expect(part2(input)).toBe("2,15");
});

test("combines two constraints before either endpoint is known", () => {
	const input = `A is +4,-6 from X
M is between X and A
M is at 10,20`;
	expect(part2(input)).toBe("8,23");
});

test("preserves a midpoint between integer coordinates", () => {
	expect(part1("SHOVEL is between A and B\nA is at -3,2\nB is at 0,3")).toBe(
		"-1.5,2.5",
	);
});
