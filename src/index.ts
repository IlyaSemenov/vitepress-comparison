import Component from "./components/ComparisonMatrix.vue"
import type { Matrix } from "./matrix"
import type { StatusDefinitions } from "./statuses"

/** The props of `ComparisonMatrix`. */
export interface ComparisonMatrixProps {
  matrix: Matrix<StatusDefinitions>
}

/** The comparison matrix of a page: features in rows, projects in columns, the first of which the matrix highlights. */
export const ComparisonMatrix = Component

export { defineMatrix } from "./matrix"
export type { Cell, CellDetails, Feature, Group, Matrix, Project } from "./matrix"
export { defaultStatuses } from "./statuses"
export type { Status, StatusDefinition, StatusDefinitions } from "./statuses"
