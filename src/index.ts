import Component from "./components/ComparisonMatrix.vue"
import type { Matrix } from "./matrix.js"
import type { StatusDefinitions } from "./statuses.js"

/** The props of `ComparisonMatrix`. */
export interface ComparisonMatrixProps {
  matrix: Matrix<StatusDefinitions>
}

/** The comparison matrix of a page: features in rows, projects in columns, the first of which the matrix highlights. */
export const ComparisonMatrix = Component

export { defineMatrix } from "./matrix.js"
export type { Cell, CellDetails, Feature, Group, Matrix, Project } from "./matrix.js"
export { defaultStatuses } from "./statuses.js"
export type { Status, StatusDefinition, StatusDefinitions } from "./statuses.js"
