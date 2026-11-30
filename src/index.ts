import type { Component as VueComponent, DefineComponent } from "vue"

import Component from "./components/ComparisonMatrix.vue"
import type { Matrix } from "./matrix"
import type { StatusDefinitions } from "./statuses"

/** The props of `ComparisonMatrix`. */
export interface ComparisonMatrixProps {
  matrix: Matrix<StatusDefinitions>
}

/** The comparison matrix of a page: features in rows, projects in columns, the first of which the matrix highlights. */
// The declarations use Vue types rather than those of Vize, which type-checks the component: the declarations that tsdown emits through the content mapper of Vize name its helper types without importing them.
// Emit the declarations with `vize check --declaration` and export the component without the cast once they resolve under `node16` (https://github.com/ubugeeei-prod/vize/issues/14169) and the declaration of a constant imports the helpers it names (https://github.com/ubugeeei-prod/vize/issues/14170).
// Vize types do not convert to `DefineComponent`, which template type checkers need to check the props, so `satisfies` checks the props before the cast.
export const ComparisonMatrix =
  Component satisfies VueComponent<ComparisonMatrixProps> as unknown as DefineComponent<ComparisonMatrixProps>

export { defineMatrix } from "./matrix"
export type { Cell, CellDetails, Feature, Group, Matrix, Project } from "./matrix"
export { defaultStatuses } from "./statuses"
export type { Status, StatusDefinition, StatusDefinitions } from "./statuses"
