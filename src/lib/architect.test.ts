import { describe, expect, it } from "vitest";
import { asking, focusOf, mapOf, next, requests, start } from "./architect";

const states = (story: Parameters<typeof mapOf>[0]) =>
  mapOf(story)
    .cards.filter((card) => card.state !== "old")
    .map((card) => card.state);

describe("the architect story", () => {
  it.each([0, 1] as const)("draws the whole plan, then waits (%i)", (which) => {
    let story = start(which);
    for (let i = 0; i < 200 && story.phase !== "ask"; i++) story = next(story);
    expect(story.phase).toBe("ask");
    expect(next(story)).toBe(story);
    expect(states(story)).toEqual(requests[which].draw.map(() => "ghost"));
  });

  it("builds one card at a time and finishes all of them", () => {
    let story = { ...asking, phase: "building" as const, count: 0 } as ReturnType<
      typeof next
    >;
    for (let built = 0; built < 5; built++) {
      const now = states(story);
      expect(now.filter((state) => state === "done")).toHaveLength(built);
      expect(now.filter((state) => state === "work")).toHaveLength(1);
      story = next(story);
    }
    expect(story.phase).toBe("done");
    expect(states(story)).toEqual(Array(5).fill("done"));
  });

  it("builds exactly what it drew", () => {
    for (const { draw, build } of requests)
      expect([...build].sort()).toEqual([...draw].sort());
  });

  it("leaves the map as it was after an undo, and keeps cards after a keep", () => {
    expect(mapOf({ ...asking, phase: "undone" }).cards).toHaveLength(10);
    expect(mapOf({ ...asking, phase: "kept" }).cards).toHaveLength(15);
    expect(states({ ...asking, phase: "kept" })).toEqual([]);
  });

  it("only draws lines between cards that are there", () => {
    expect(mapOf(start()).lines).toHaveLength(8);
    expect(mapOf(asking).lines).toHaveLength(13);
  });

  it("points small screens at a place on the map", () => {
    for (let story = start(), i = 0; i < 70; i++, story = next(story)) {
      expect(focusOf(story)).toBeGreaterThanOrEqual(0);
      expect(focusOf(story)).toBeLessThanOrEqual(1);
    }
  });
});
