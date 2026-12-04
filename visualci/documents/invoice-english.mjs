// An English invoice for a customer in Dubai. The font stack is Roboto, then
// Noto Sans Arabic for the customer's name and address in Arabic.
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { createElement as e } from "react";

const s = StyleSheet.create({
  page: { fontFamily: ["Roboto", "Noto Sans Arabic"], fontSize: 10, padding: 40, color: "#222" },
  h1: { fontSize: 22, fontWeight: "bold", marginBottom: 4 },
  muted: { color: "#666" },
  section: { marginTop: 14 },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#e5e5e5", paddingVertical: 6 },
  head: { backgroundColor: "#f3f3f3", fontWeight: "bold" },
  name: { flex: 4 }, qty: { flex: 1, textAlign: "right" }, price: { flex: 2, textAlign: "right" }, amount: { flex: 2, textAlign: "right" },
  totals: { marginTop: 14, padding: 10, backgroundColor: "#f6f6f6", alignItems: "flex-end" },
});

const invoice = {
  number: "INV-2026-0413", date: "4 December 2026", dueDays: 30, vat: 5, discount: 10, currency: "AED",
  customer: { name: "شركة النور للتجارة", nameLatin: "Al Noor Trading LLC", contact: "محمد الأحمد", city: "دبي" },
  items: [
    { name: "Annual support plan", qty: 1, price: 12000 },
    { name: "On-site training (2 days)", qty: 2, price: 3500 },
    { name: "Arabic localisation: عقد رقم ١٧", qty: 1, price: 4800 },
  ],
};
const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const subtotal = invoice.items.reduce((t, i) => t + i.qty * i.price, 0);
const discount = (subtotal * invoice.discount) / 100;
const vat = ((subtotal - discount) * invoice.vat) / 100;

export default () =>
  e(Document, { title: `Invoice ${invoice.number}` },
    e(Page, { size: "A4", style: s.page },
      e(Text, { style: s.h1 }, "Tax invoice"),
      e(Text, null, "Invoice number: ", invoice.number),
      e(Text, null, "Date: ", invoice.date),
      e(Text, { style: s.muted }, "Due within ", invoice.dueDays, " days"),
      e(View, { style: s.section },
        e(Text, { style: { fontWeight: "bold" } }, "Bill to"),
        e(Text, null, invoice.customer.nameLatin, " (", invoice.customer.name, ")"),
        e(Text, null, "Attention: ", invoice.customer.contact, ", ", invoice.customer.city)),
      e(View, { style: [s.section, s.row, s.head] },
        e(Text, { style: s.name }, "Item"), e(Text, { style: s.qty }, "Qty"),
        e(Text, { style: s.price }, "Unit price"), e(Text, { style: s.amount }, "Amount")),
      ...invoice.items.map((item) =>
        e(View, { style: s.row, key: item.name },
          e(Text, { style: s.name }, item.name),
          e(Text, { style: s.qty }, item.qty, "×"),
          e(Text, { style: s.price }, money(item.price)),
          e(Text, { style: s.amount }, money(item.qty * item.price), " ", invoice.currency))),
      e(View, { style: s.totals },
        e(Text, null, "Subtotal: ", money(subtotal), " ", invoice.currency),
        e(Text, null, "Discount (", invoice.discount, "%): -", money(discount)),
        e(Text, null, "VAT (", invoice.vat, "%): ", money(vat)),
        e(Text, { style: { fontSize: 13, fontWeight: "bold", marginTop: 4 } },
          "Total due: ", money(subtotal - discount + vat), " ", invoice.currency)),
      e(Text, { style: [s.section, s.muted] }, "Thank you for your business. شكراً لتعاملكم معنا.")));
