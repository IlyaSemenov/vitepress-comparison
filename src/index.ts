import Component from "./components/ComparisonMatrix.vue"
import type { Matrix } from "./matrix.ts"
import type { StatusDefinitions } from "./statuses.ts"

/** The props of `ComparisonMatrix`. */
export interface ComparisonMatrixProps {
  matrix: Matrix<StatusDefinitions>
}

/** The comparison matrix of a page: features in rows, projects in columns, the first of which the matrix highlights. */
export const ComparisonMatrix = Component

export { defineMatrix } from "./matrix.ts"
export type { Cell, CellDetails, Feature, Group, Matrix, Project } from "./matrix.ts"
export { defaultStatuses } from "./statuses.ts"
export type { Status, StatusDefinition, StatusDefinitions } from "./statuses.ts"
