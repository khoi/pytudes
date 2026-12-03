import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

test("multiplies the IDs at each end of the inventory frequency ranking", () => {
	const sample =
		"57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76";
	expect(part1(sample)).toBe(186276);
	expect(part2(sample)).toBe(193050);
});
