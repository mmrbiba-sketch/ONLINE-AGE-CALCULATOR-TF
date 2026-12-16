import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { calculatorTools } from "./tools";

describe("homepage calculator tools", () => {
  it("lists the nine requested tools in order and links only to existing pages", () => {
    expect(calculatorTools.map(({ name }) => name)).toEqual([
      "Baby",
      "School",
      "Lunar",
      "Pet",
      "Tree",
      "Korean",
      "Tire",
      "Chronological",
      "Age Difference",
    ]);

    expect(calculatorTools).toHaveLength(9);
    expect(
      calculatorTools.every(({ href }) =>
        existsSync(join(process.cwd(), "src", "app", href.slice(1), "page.tsx")),
      ),
    ).toBe(true);
  });
});
