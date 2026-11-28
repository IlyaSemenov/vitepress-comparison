import { describe, expect, test } from "bun:test"

import { defineMatrix, type Matrix, resolveCells } from "./matrix"
import { defaultStatuses } from "./statuses"

describe("resolveCells", () => {
  const own = { id: "own", name: "Own" }
  const other = { id: "other", name: "Other" }
  const matrix: Matrix = { statuses: defaultStatuses, projects: [own, other], groups: [] }

  test("resolves the cells in the order of the columns, with a missing cell unknown", () => {
    const cells = resolveCells(matrix, {
      id: "feature",
      title: "Feature",
      description: "Description.",
      cells: { other: { status: "limited", note: "Note." }, own: "supported" },
    })
    expect(cells).toEqual([
      { status: "supported", project: own, definition: defaultStatuses.supported },
      { status: "limited", note: "Note.", project: other, definition: defaultStatuses.limited },
    ])
    expect(
      resolveCells(matrix, { id: "empty", title: "Empty", description: "Description.", cells: {} }),
    ).toMatchObject([{ status: "unknown" }, { status: "unknown" }])
  })

  test("throws on a status that the matrix does not define", () => {
    expect(() =>
      resolveCells(matrix, {
        id: "feature",
        title: "Feature",
        description: "Description.",
        cells: { other: "missing" },
      }),
    ).toThrow('The cell of project "other" in feature "feature" has status "missing"')
  })

  test("throws on a cell without the href that its status requires", () => {
    const removed = { label: "Removed", icon: "<svg />", color: "red", requiresHref: true }
    expect(() =>
      resolveCells(
        { ...matrix, statuses: { ...defaultStatuses, removed } },
        {
          id: "feature",
          title: "Feature",
          description: "Description.",
          cells: { other: "removed" },
        },
      ),
    ).toThrow('has status "removed", which requires href')
  })
})

describe("defineMatrix", () => {
  test("uses defaultStatuses when statuses is omitted", () => {
    expect(defineMatrix({ projects: [], groups: [] }).statuses).toBe(defaultStatuses)
  })

  test("throws on a cell that its statuses reject", () => {
    expect(() =>
      defineMatrix({
        statuses: { unknown: defaultStatuses.unknown },
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "feature",
                title: "Feature",
                description: "Description.",
                // @ts-expect-error The statuses of the matrix lack supported.
                cells: { own: "supported" },
              },
            ],
          },
        ],
      }),
    ).toThrow('has status "supported", which the matrix does not define')
  })
})
