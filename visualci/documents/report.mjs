// A long English report in the built-in Helvetica: justified, hyphenated
// paragraphs over several pages, a table and running page numbers.
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { createElement as e } from "react";

const s = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 10.5, lineHeight: 1.45, paddingTop: 50, paddingBottom: 60, paddingHorizontal: 56, color: "#222" },
  h1: { fontFamily: "Helvetica-Bold", fontSize: 24, marginBottom: 6 },
  h2: { fontFamily: "Helvetica-Bold", fontSize: 14, marginTop: 16, marginBottom: 6 },
  p: { textAlign: "justify", marginBottom: 8 },
  row: { flexDirection: "row", borderBottomWidth: 0.5, borderColor: "#bbb", paddingVertical: 4 },
  cell: { flex: 1 }, num: { flex: 1, textAlign: "right" },
  footer: { position: "absolute", bottom: 28, left: 56, right: 56, fontSize: 8, color: "#888", flexDirection: "row", justifyContent: "space-between" },
});

const paragraphs = [
  "Quarterly operations covered three regions and eleven distribution centres. Throughput rose for the fourth consecutive quarter, while the average time from order to dispatch fell from 31 hours to 26. Most of the improvement came from the consolidation of the two northern warehouses into a single automated facility, which now handles roughly forty percent of all outbound parcels.",
  "Supplier performance was uneven. On-time delivery from the twelve largest suppliers averaged 94.2 percent, but two packaging suppliers fell below the contractual threshold of ninety percent in two of the three months. Both have submitted remediation plans; procurement will review progress at the end of next quarter and decide whether to renew the agreements.",
  "Customer satisfaction, measured by the post-delivery survey, held steady at 4.4 out of 5. Comments about damaged goods dropped by a third after the switch to recyclable moulded-fibre inserts. Complaints about delivery windows rose slightly, concentrated in rural postcodes where a carrier changed its collection schedule without notice.",
  "Capital expenditure was below budget. The conveyor upgrade at the southern centre slipped into next quarter because of a delayed parts shipment, and the electric-van pilot was extended rather than expanded, pending charging infrastructure at two depots. Operating costs per parcel fell by 6.8 percent, helped by lower fuel prices and the warehouse consolidation.",
  "Headcount rose by fourteen, mostly in seasonal roles that will end in January. Voluntary turnover in warehouse roles was 3.1 percent for the quarter, the lowest in two years, which managers attribute to the new shift-swapping system and the revised overtime policy introduced in the summer.",
];
const rows = [["North", "412,880", "25.1", "4.5"], ["Central", "298,104", "27.4", "4.3"], ["South", "351,977", "26.2", "4.4"]];

export default () =>
  e(Document, { title: "Quarterly operations report" },
    e(Page, { size: "A4", style: s.page },
      e(Text, { style: s.h1 }, "Quarterly operations report"),
      e(Text, { style: { color: "#666", marginBottom: 12 } }, "Third quarter, prepared for the board"),
      ...[1, 2, 3].flatMap((section) => [
        e(Text, { style: s.h2, key: `h${section}`, minPresenceAhead: 40 }, `${section}. ${["Summary", "Detail by area", "Outlook"][section - 1]}`),
        ...paragraphs.map((text, i) => e(Text, { style: s.p, key: `${section}-${i}`, hyphenationCallback: undefined }, text)),
        section === 2 && e(View, { key: "table", style: { marginVertical: 8 }, wrap: false },
          e(View, { style: [s.row, { borderBottomWidth: 1 }] }, ...["Region", "Parcels", "Hours to dispatch", "Satisfaction"].map((h, i) => e(Text, { key: h, style: [i ? s.num : s.cell, { fontFamily: "Helvetica-Bold" }] }, h))),
          ...rows.map((r) => e(View, { key: r[0], style: s.row }, ...r.map((c, i) => e(Text, { key: i, style: i ? s.num : s.cell }, c))))),
      ].filter(Boolean)),
      e(View, { style: s.footer, fixed: true },
        e(Text, null, "Quarterly operations report"),
        e(Text, { render: ({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}` }))));
