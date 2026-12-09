import { describe, expect, it } from "vitest";
import { addRecentTrip, parseRecentTrips, type RecentTrip } from "./recentTrips";

const a: RecentTrip = { from: "liguanea", to: "papine" };
const b: RecentTrip = { from: "hwt", to: "parade" };
const c: RecentTrip = { from: "uwi", to: "hwt" };
const d: RecentTrip = { from: "papine", to: "liguanea" };

describe("addRecentTrip", () => {
  it("puts the newest trip first and keeps only three", () => {
    expect(addRecentTrip([c, b, a], d)).toEqual([d, c, b]);
  });

  it("moves a repeated trip to the top instead of saving it twice", () => {
    expect(addRecentTrip([c, b, a], { ...a })).toEqual([a, c, b]);
  });

  it("ignores empty or same-place trips", () => {
    expect(addRecentTrip([a], { from: "", to: "papine" })).toEqual([a]);
    expect(addRecentTrip([a], { from: "hwt", to: "hwt" })).toEqual([a]);
  });
});

describe("parseRecentTrips", () => {
  it("returns nothing for missing or broken data", () => {
    expect(parseRecentTrips(null)).toEqual([]);
    expect(parseRecentTrips("not json")).toEqual([]);
    expect(parseRecentTrips('{"from":"a"}')).toEqual([]);
  });

  it("drops bad entries and duplicates and caps the list", () => {
    const raw = JSON.stringify([a, { from: 1 }, b, a, c, d]);
    expect(parseRecentTrips(raw)).toEqual([a, b, c]);
  });
});
