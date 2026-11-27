import { defineMatrix } from "./matrix"

defineMatrix({
  projects: [
    { id: "own", name: "Own", version: "1.0.0" },
    { id: "other", name: "Other" },
  ],
  groups: [
    {
      id: "group",
      title: "Group",
      features: [
        {
          id: "feature",
          title: "Feature",
          description: "Description.",
          cells: {
            own: "supported",
            other: { status: "declined", href: "https://example.com/decision" },
          },
        },
        {
          id: "unknown-project",
          title: "Unknown project",
          description: "Description.",
          // @ts-expect-error A cell takes only the id of a project of the matrix.
          cells: { missing: "supported" },
        },
        {
          id: "declined-without-link",
          title: "Declined without link",
          description: "Description.",
          cells: {
            // @ts-expect-error A declined cell links the decision of the maintainers.
            other: "declined",
          },
        },
        {
          id: "declined-details-without-link",
          title: "Declined details without link",
          description: "Description.",
          cells: {
            // @ts-expect-error A declined cell links the decision of the maintainers.
            other: { status: "declined", note: "Out of scope." },
          },
        },
      ],
    },
  ],
})
