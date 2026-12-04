// react-pdf's own font-family-fallback example (apps/examples), ported to
// plain JavaScript with the fonts this folder ships.
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { createElement as e } from "react";

const s = StyleSheet.create({
  body: { padding: 40, backgroundColor: "#fafafa" },
  title: { fontSize: 18, fontWeight: "bold", color: "#1a1a1a" },
  subtitle: { fontSize: 9, color: "#888", marginBottom: 20 },
  card: { backgroundColor: "#ffffff", borderRadius: 5, padding: 16, borderWidth: 1, borderColor: "#e8e8e8", marginBottom: 8 },
  cardLabel: { fontSize: 8, color: "#999", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 },
  regular: { fontFamily: ["Roboto", "Noto Sans Arabic"], fontSize: 14 },
  default: { fontFamily: ["Courier-Bold", "Noto Sans Arabic"], fontSize: 14 },
});

const card = (label, ...children) => e(View, { style: s.card }, e(Text, { style: s.cardLabel }, label), ...children);

export default () =>
  e(Document, null,
    e(Page, { style: s.body },
      e(Text, { style: [s.title, { fontFamily: "Roboto" }] }, "Font Family Fallback"),
      e(Text, { style: [s.subtitle, { fontFamily: "Roboto" }] }, "Demonstrating font fallbacks, mixed families, weights, and styles"),
      card("Default Courier", e(Text, { style: { fontFamily: "Courier", fontSize: 14 } }, "This font is default Courier")),
      card("Roboto + Noto Sans Arabic fallback", e(Text, { style: s.regular }, "Roboto / امتحان")),
      card("Courier-Bold + Noto Sans Arabic fallback", e(Text, { style: s.default }, "Courier-Bold / امتحان")),
      card("Multiple font families and weights on the same line",
        e(Text, { style: { fontFamily: "Roboto", fontSize: 14 } },
          "Roboto Normal", " / ",
          e(Text, { style: { fontWeight: "bold" } }, "Roboto Bold"), " / ",
          e(Text, { style: { fontFamily: "Courier" } }, "Courier")))));
