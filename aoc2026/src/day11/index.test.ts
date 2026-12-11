import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`;

test("locates the hard copy of pi", () => {
	expect(part1(sample)).toBe(3545n);
});

test("counts all locations containing pi", () => {
	expect(part2(sample)).toBe(40n);
});

test("counts both a negative location and the unchanged threshold", () => {
	expect(part2("acc = acc + 4000 if acc < 2026")).toBe(2n);
	expect(part2("acc = 0 - acc if acc < 2026")).toBe(2n);
});

test("strict guards leave equality alone and can make the target unreachable", () => {
	expect(part1("acc = acc + 1 if acc > 2026")).toBe(2026n);
	expect(part2("acc = acc + 1 if acc > 2025")).toBe(0n);
});

test("retains integer precision when locations exceed the safe number range", () => {
	const input =
		"acc = acc + 1 if acc < 9007199254740993\nacc = acc + -9007199254738967";
	expect(part2(input)).toBe(2n);
});
