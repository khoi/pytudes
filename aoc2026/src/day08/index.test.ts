import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const sample = `Seed: abcde
Password start: 60
Password length: 8`;

test("reads the password across two reversed copies", () => {
	expect(part1(sample)).toBe("dceacbed");
});

test("reads the password at the corrected starting position", () => {
	expect(part2(sample)).toBe("edebcaac");
});

test("matches direct expansion at every position through step 24", () => {
	for (const seed of ["a", "ab", "abcde"]) {
		let expanded = seed;
		for (let step = 1; step <= 24; step++) {
			const copy = expanded.slice(step - 1, 2 * step - 1);
			expanded += [...copy].reverse().join("");
		}
		const input = `Seed: ${seed}\nPassword start: 1\nPassword length: ${expanded.length}`;
		expect(part1(input)).toBe(expanded);
	}
});
