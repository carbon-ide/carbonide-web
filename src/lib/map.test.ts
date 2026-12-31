import { describe, expect, it } from "vitest";
import { cards, links, reach, scenes } from "./map";

describe("the live map", () => {
  it("only joins and activates cards that exist", () => {
    const ids = new Set(cards.map(({ id }) => id));
    for (const { from, to } of links)
      expect(ids.has(from) && ids.has(to)).toBe(true);
    for (const { active } of scenes) expect(ids.has(active)).toBe(true);
  });

  it("follows a change to everything that uses it", () => {
    const { near, files } = reach("1-2");
    expect(files).toBe(3);
    expect(Object.fromEntries(near)).toEqual({
      "0-2": 0,
      "1-2": 0,
      "2-1": 1,
      "2-2": 1,
      "3-1": 2,
    });
  });
});
