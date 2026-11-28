// The statuses that the cells of a comparison matrix take, and the default set of them.

import declined from "./icons/declined.svg?raw"
import external from "./icons/external.svg?raw"
import limited from "./icons/limited.svg?raw"
import preview from "./icons/preview.svg?raw"
import supported from "./icons/supported.svg?raw"
import unknown from "./icons/unknown.svg?raw"
import unsupported from "./icons/unsupported.svg?raw"

/** A status that the cells of a matrix take: how its icon looks and what it is called. */
export interface StatusDefinition {
  /** The name of the status in the legend and in the popovers of its cells. */
  label: string
  /** The SVG markup of the icon, which the matrix draws 18 pixels wide, so that a `viewBox` scales it and `currentColor` takes `color`. */
  icon: string
  /** The CSS color of the icon, such as `var(--vp-c-green-1)`. */
  color: string
  /** Whether a cell of the status requires `href`, such as the decision of the maintainers for `declined`. */
  requiresHref?: boolean
}

/**
 * The statuses of a matrix by their ids, in the order of the legend.
 * The set includes `unknown`, the status of a project without a cell.
 */
export type StatusDefinitions = Readonly<Record<string, StatusDefinition>> & {
  readonly unknown: StatusDefinition
}

/**
 * The statuses of a matrix that defines no others, by what a project can do rather than by how close it is to the first project:
 *
 * - `supported`: built in.
 * - `limited`: with limitations, or composed by hand from lower-level parts.
 * - `external`: through a separate library.
 * - `preview`: behind a preview or experimental feature.
 * - `unsupported`: missing, or present but broken in the reviewed version.
 * - `declined`: missing because its maintainers declined it, which the cell links.
 * - `unknown`: not reviewed yet, which never stands for `unsupported`.
 */
export const defaultStatuses = {
  supported: { label: "Supported", icon: supported, color: "var(--vp-c-green-1)" },
  limited: { label: "Limited or manual", icon: limited, color: "var(--vp-c-yellow-1)" },
  external: { label: "Separate library", icon: external, color: "var(--vp-c-indigo-1)" },
  preview: { label: "Preview feature", icon: preview, color: "var(--vp-c-yellow-1)" },
  unsupported: { label: "Not supported", icon: unsupported, color: "var(--vp-c-red-1)" },
  declined: {
    label: "Declined by maintainers",
    icon: declined,
    color: "var(--vp-c-red-1)",
    requiresHref: true,
  },
  unknown: {
    label: "Not reviewed yet",
    icon: unknown,
    // The lightest text color of the theme still draws as much attention as a status that was reviewed.
    color: "color-mix(in srgb, var(--vp-c-text-3) 60%, transparent)",
  },
} as const satisfies StatusDefinitions

/** The id of a default status. */
export type Status = keyof typeof defaultStatuses
