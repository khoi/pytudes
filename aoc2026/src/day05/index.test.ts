import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = "[9] [*9] [/2] [1->9] [oct] [bksp]";

test("sums distinct displays reachable within three presses", () => {
	expect(part1(sample)).toBe(4268n);
});

test("sums all reachable displays while blocking overflow", () => {
	expect(part2(sample)).toBe(35332647n);
	expect(part2("[9]")).toBe(9n + 99n + 999n + 9999n);
});
