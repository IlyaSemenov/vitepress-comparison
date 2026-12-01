// The model of a comparison matrix, which ComparisonMatrix renders.

import { defaultStatuses, type StatusDefinition, type StatusDefinitions } from "./statuses.ts"

/** The ids of the statuses of a set whose cells require `href`. */
type StatusRequiringHref<S extends StatusDefinitions> = {
  [K in keyof S & string]: S[K] extends { requiresHref: true } ? K : never
}[keyof S & string]

/** The ids of the statuses of a set whose cells do not require `href`. */
type StatusWithOptionalHref<S extends StatusDefinitions> = Exclude<
  keyof S & string,
  StatusRequiringHref<S>
>

/**
 * A cell of a project for a feature: its status with optional details.
 * A cell of a status that requires `href`, such as `declined`, sets it.
 */
export type CellDetails<S extends StatusDefinitions = typeof defaultStatuses> = CellFields &
  ({ status: StatusWithOptionalHref<S> } | { status: StatusRequiringHref<S>; href: string })

/** The fields of a cell beside its status. */
interface CellFields {
  /** One or two sentences of what the project does, with code in backticks. */
  note?: string
  /** The evidence: a page of the site, starting with `/`, or an external source. */
  href?: string
  /** The version of the project that the evidence describes, when it differs from the version of its column. */
  version?: string
  /** The URL of a backlog item that would add the missing feature to the first project. */
  plan?: string
}

/** A cell of a project for a feature: a status alone, unless it requires `href`, or a status with its details. */
export type Cell<S extends StatusDefinitions = typeof defaultStatuses> =
  | StatusWithOptionalHref<S>
  | CellDetails<S>

/** A column of the matrix. */
export interface Project<Id extends string = string> {
  id: Id
  name: string
  /** The version that the column describes unless a cell names another one. */
  version?: string
  url?: string
}

/** A row of the matrix. */
export interface Feature<
  Id extends string = string,
  S extends StatusDefinitions = typeof defaultStatuses,
> {
  /** The anchor of the row, unique on its page. */
  id: string
  title: string
  /** One or two sentences of what the feature does, with code in backticks. */
  description: string
  /** The URL of research behind the row, such as a detailed comparison of the feature. */
  research?: string
  /** The cells by the ids of their projects. A project without a cell is `unknown`. */
  cells: Partial<Record<Id, Cell<S>>>
}

/** A titled group of rows. */
export interface Group<
  Id extends string = string,
  S extends StatusDefinitions = typeof defaultStatuses,
> {
  /** The anchor of the group, unique on its page. */
  id: string
  title: string
  /** A page that compares the features of the group in more detail, such as another matrix. */
  link?: { text: string; href: string }
  features: readonly Feature<Id, S>[]
}

/** The statuses, the projects, and the rows of a comparison matrix. */
export interface Matrix<S extends StatusDefinitions = typeof defaultStatuses> {
  statuses: S
  projects: readonly Project[]
  groups: readonly Group<string, S>[]
}

/**
 * Defines a matrix whose first project is the one the page presents, which its column highlights.
 * The cells of each feature take the ids of the projects as keys and the ids of `statuses` as statuses, which default to `defaultStatuses`.
 * Throws when the cell of a project takes a status that `statuses` lack, or lacks the `href` that its status requires.
 */
export function defineMatrix<
  const Id extends string,
  const S extends StatusDefinitions = typeof defaultStatuses,
>(matrix: {
  statuses?: S
  projects: readonly Project<Id>[]
  groups: readonly Group<NoInfer<Id>, NoInfer<S>>[]
}): Matrix<NoInfer<S>> {
  const { statuses = defaultStatuses, projects, groups } = matrix
  const result: Matrix<StatusDefinitions> = { statuses, projects, groups }
  // Resolving the cells checks them against their statuses, so that a cell that types did not check fails here rather than in the rendering.
  for (const group of groups) for (const feature of group.features) resolveCells(result, feature)
  // A call that omits `statuses` gets the default of `S`, the type of `defaultStatuses`: `NoInfer` keeps an annotation of the result from inferring `S`.
  return result as Matrix<S>
}

/**
 * Resolves a matrix for the rendering: its groups with the cells of each feature in the order of the columns, and its legend.
 * The legend lists the statuses that the cells take, in the order of the keys of `matrix.statuses`, and leaves out the others.
 * Throws when a cell takes a status that the matrix lacks, or lacks the `href` that its status requires.
 */
export function resolveMatrix(matrix: Matrix<StatusDefinitions>) {
  const groups = matrix.groups.map(group => ({
    ...group,
    features: group.features.map(feature => ({
      ...feature,
      cells: resolveCells(matrix, feature),
    })),
  }))
  const used = new Set(
    groups.flatMap(group =>
      group.features.flatMap(feature => feature.cells.map(cell => cell.status)),
    ),
  )
  const legend = Object.entries(matrix.statuses)
    .filter(([id]) => used.has(id))
    .map(([id, definition]) => ({ id, definition }))
  return { groups, legend }
}

/** A cell of a feature resolved for the rendering: its details with its project and the definition of its status. */
export type ResolvedCell = CellDetails<StatusDefinitions> & {
  project: Project
  definition: StatusDefinition
}

/**
 * Returns the cells of a feature in the order of the columns of a matrix, where a project without a cell is `unknown`.
 * Throws when a cell takes a status that the matrix lacks, or lacks the `href` that its status requires.
 */
export function resolveCells(
  matrix: Matrix<StatusDefinitions>,
  feature: Feature<string, StatusDefinitions>,
): ResolvedCell[] {
  return matrix.projects.map(project => {
    const details = toCellDetails(feature.cells[project.id] ?? "unknown")
    const definition = matrix.statuses[details.status]
    const cell = `The cell of project "${project.id}" in feature "${feature.id}"`
    if (!definition) {
      throw new Error(`${cell} has status "${details.status}", which the matrix does not define.`)
    }
    if (definition.requiresHref && !details.href) {
      throw new Error(`${cell} has status "${details.status}", which requires href.`)
    }
    return { ...details, project, definition }
  })
}

/** Returns a cell in object form, also when it is a status alone. */
function toCellDetails(cell: Cell<StatusDefinitions>): CellDetails<StatusDefinitions> {
  return typeof cell === "string" ? { status: cell } : cell
}
