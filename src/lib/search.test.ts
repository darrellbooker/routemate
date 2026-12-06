import { describe, expect, it } from "vitest";
import { findRoutes, type RouteForSearch } from "./search";

const routes: RouteForSearch[] = [
  { id: "a", stops: [{ placeId: "hwt", order: 0 }, { placeId: "liguanea", order: 1 }, { placeId: "papine", order: 2 }] },
  { id: "b", stops: [{ placeId: "parade", order: 0 }, { placeId: "liguanea", order: 1 }, { placeId: "uwi", order: 2 }, { placeId: "papine", order: 3 }] },
  { id: "c", stops: [{ placeId: "hwt", order: 0 }, { placeId: "constantspring", order: 1 }] },
];

describe("findRoutes", () => {
  it("returns routes that serve both places, most direct first", () => {
    const result = findRoutes("liguanea", "papine", routes);
    expect(result.map((r) => r.routeId)).toEqual(["a", "b"]);
    expect(result[0].stopsBetween).toBe(1);
  });

  it("matches trips in the reverse direction", () => {
    const [match] = findRoutes("papine", "hwt", routes);
    expect(match).toMatchObject({ routeId: "a", reversed: true, stopsBetween: 2 });
  });

  it("returns nothing for the same place or missing input", () => {
    expect(findRoutes("hwt", "hwt", routes)).toEqual([]);
    expect(findRoutes("", "papine", routes)).toEqual([]);
  });

  it("returns nothing when no route serves both places", () => {
    expect(findRoutes("constantspring", "uwi", routes)).toEqual([]);
  });
});
