import { test } from "bun:test"

import {
  type ComparisonMatrix,
  type ComparisonMatrixProps,
  defaultStatuses,
  defineMatrix,
} from "./index"

test("ComparisonMatrixProps takes a matrix of custom statuses", () => {
  const matrix = defineMatrix({
    statuses: {
      ...defaultStatuses,
      deprecated: { label: "Deprecated", icon: "<svg />", color: "purple" },
    },
    projects: [],
    groups: [],
  })
  const props: ComparisonMatrixProps = { matrix }
  void props
})

test("ComparisonMatrix exposes its matrix prop", () => {
  type MatrixProp = InstanceType<typeof ComparisonMatrix>["$props"]["matrix"]

  const matrix = defineMatrix({ statuses: defaultStatuses, projects: [], groups: [] })
  const valid: MatrixProp = matrix
  // @ts-expect-error a string is not a matrix
  const invalid: MatrixProp = "not a matrix"
  void [valid, invalid]
})
