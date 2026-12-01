import ComparisonMatrix from "./components/ComparisonMatrix.vue"
import type { Matrix } from "./matrix"
import type { StatusDefinitions } from "./statuses"

/** The props of `ComparisonMatrix`. */
export interface ComparisonMatrixProps {
  matrix: Matrix<StatusDefinitions>
}

export { ComparisonMatrix }

export { defineMatrix } from "./matrix"
export type { Cell, CellDetails, Feature, Group, Matrix, Project } from "./matrix"
export { defaultStatuses } from "./statuses"
export type { Status, StatusDefinition, StatusDefinitions } from "./statuses"
