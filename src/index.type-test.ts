import { test } from "bun:test"

import { type ComparisonMatrixProps, defaultStatuses, defineMatrix } from "./index"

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
