import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

test("follows the next strictly forward waypoint of each color", () => {
	expect(part1("obbvb")).toBe(16);
	expect(part1("roygbv")).toBe(11);
	expect(part1("vbgyor")).toBe(30);
	expect(part1("vvvvvv")).toBe(35);
});

test("greedily uses the furthest available waypoint at every instruction", () => {
	expect(part2("rybryb")).toBe(32);
	expect(part2("vrvbvg")).toBe(33);
	expect(part2("groovyyoyo")).toBe(55);
	expect(part2("roygbvroygbvroygbv")).toBe(103);
});
