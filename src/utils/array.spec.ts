import { describe, expect, test } from "vitest";
import { groupBy } from "./array";

describe("Array utils", () => {
  test("Should group array items by a key", {}, () => {
    const data = [
      { id: 1, category: "A" },
      { id: 2, category: "B" },
      { id: 3, category: "A" },
    ];
    const grouped = groupBy(data, (item) => item.category);
    expect(grouped).toEqual({
      A: [
        { id: 1, category: "A" },
        { id: 3, category: "A" },
      ],
      B: [{ id: 2, category: "B" }],
    });
  });
});
