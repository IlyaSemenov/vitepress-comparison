// The model of a comparison matrix, which ComparisonMatrix renders.

/**
 * What a project offers for a feature, by what it can do rather than by how close it is to the first project.
 *
 * - `supported`: built in.
 * - `limited`: with limitations, or composed by hand from lower-level parts.
 * - `external`: through a separate library.
 * - `preview`: behind a preview or experimental feature.
 * - `unsupported`: missing, or present but broken in the reviewed version.
 * - `declined`: missing because its maintainers declined it, which the cell links.
 * - `unknown`: not reviewed yet, which never stands for `unsupported`.
 */
export type Status =
  | "supported"
  | "limited"
  | "external"
  | "preview"
  | "unsupported"
  | "declined"
  | "unknown"

/**
 * A cell of a project for a feature: its status with optional details.
 * A `declined` cell requires `href`, the link to the decision of the maintainers.
 */
export type CellDetails = CellFields &
  (
    | { status: Exclude<Status, "declined"> }
    // A `declined` cell links the decision of the maintainers.
    | { status: "declined"; href: string }
  )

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

/** A cell of a project for a feature: a status alone, except `declined`, or a status with its details. */
export type Cell = Exclude<Status, "declined"> | CellDetails

/** A column of the matrix. */
export interface Project<Id extends string = string> {
  id: Id
  name: string
  /** The version that the column describes unless a cell names another one. */
  version?: string
  url?: string
}

/** A row of the matrix. */
export interface Feature<Id extends string = string> {
  /** The anchor of the row, unique on its page. */
  id: string
  title: string
  /** One or two sentences of what the feature does, with code in backticks. */
  description: string
  /** The URL of research behind the row, such as a detailed comparison of the feature. */
  research?: string
  /** The cells by the ids of their projects. A project without a cell is `unknown`. */
  cells: Partial<Record<Id, Cell>>
}

/** A titled group of rows. */
export interface Group<Id extends string = string> {
  /** The anchor of the group, unique on its page. */
  id: string
  title: string
  /** A page that compares the features of the group in more detail, such as another matrix. */
  link?: { text: string; href: string }
  features: readonly Feature<Id>[]
}

/** The projects and the rows of a comparison matrix. */
export interface Matrix {
  projects: readonly Project[]
  groups: readonly Group[]
}

/**
 * Defines a matrix whose first project is the one the page presents, which its column highlights.
 * The cells of each feature take the ids of the projects as keys.
 */
export function defineMatrix<const Id extends string>(matrix: {
  projects: readonly Project<Id>[]
  groups: readonly Group<NoInfer<Id>>[]
}): Matrix {
  return matrix
}

/** Returns a cell in object form, also when it is a status alone. */
export function toCellDetails(cell: Cell): CellDetails {
  return typeof cell === "string" ? { status: cell } : cell
}
