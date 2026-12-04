// An Arabic tax invoice. The page's font stack is Noto Sans Arabic, then
// Noto Sans for the Latin letters, digits and punctuation the Arabic subset
// doesn't have. Each Text is written as JSX would split it: an expression
// like <Text>({invoice.vat}%)</Text> becomes the children "(", 5, "%)".
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { createElement as e } from "react";

const s = StyleSheet.create({
  page: { fontFamily: ["Noto Sans Arabic", "Noto Sans"], fontSize: 10, padding: 40, color: "#222", textAlign: "right" },
  h1: { fontSize: 22, fontWeight: "bold", marginBottom: 4 },
  muted: { color: "#666" },
  section: { marginTop: 14 },
  row: { flexDirection: "row-reverse", borderBottomWidth: 1, borderColor: "#e5e5e5", paddingVertical: 6 },
  head: { backgroundColor: "#f3f3f3", fontWeight: "bold" },
  name: { flex: 4 }, qty: { flex: 1 }, price: { flex: 2 }, amount: { flex: 2 },
  totals: { marginTop: 14, padding: 10, backgroundColor: "#f6f6f6" },
});

const invoice = {
  number: "INV-2026-0412", day: 4, month: 12, year: 2026, dueDays: 30, vat: 5, discount: 10, currency: "AED",
  seller: { name: "متجر الريادة للإلكترونيات", trn: "100234567800003", phone: "4 123 4567", email: "sales@alriyada.example" },
  customer: { name: "شركة النور للتجارة", contact: "محمد الأحمد", city: "دبي", phone: "50 765 4321" },
  items: [
    { name: "حاسوب محمول MacBook Air", qty: 2, price: 4299 },
    { name: "شاشة Dell UltraSharp", qty: 3, price: 2150 },
    { name: "سماعات لاسلكية", qty: 4, price: 949 },
    { name: "شاحن USB-C", qty: 6, price: 129 },
  ],
};
const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const subtotal = invoice.items.reduce((t, i) => t + i.qty * i.price, 0);
const discount = (subtotal * invoice.discount) / 100;
const vat = ((subtotal - discount) * invoice.vat) / 100;

export default () =>
  e(Document, { title: "فاتورة ضريبية" },
    e(Page, { size: "A4", style: s.page },
      e(Text, { style: s.h1 }, "فاتورة ضريبية"),
      // <Text>رقم الفاتورة: {invoice.number}</Text>
      e(Text, null, "رقم الفاتورة: ", invoice.number),
      // <Text>التاريخ: {day}/{month}/{year}</Text>
      e(Text, null, "التاريخ: ", invoice.day, "/", invoice.month, "/", invoice.year),
      // <Text>الاستحقاق: خلال {dueDays} يوماً</Text>
      e(Text, { style: s.muted }, "الاستحقاق: خلال ", invoice.dueDays, " يوماً"),
      e(View, { style: s.section },
        e(Text, { style: { fontWeight: "bold" } }, "البائع"),
        e(Text, null, invoice.seller.name),
        e(Text, null, "الرقم الضريبي: ", invoice.seller.trn),
        // <Text>هاتف: +971 {phone}</Text>
        e(Text, null, "هاتف: +971 ", invoice.seller.phone),
        e(Text, null, "البريد الإلكتروني: ", invoice.seller.email)),
      e(View, { style: s.section },
        e(Text, { style: { fontWeight: "bold" } }, "العميل"),
        e(Text, null, invoice.customer.name),
        e(Text, null, "عناية: ", invoice.customer.contact, "، ", invoice.customer.city),
        e(Text, null, "هاتف: +971 ", invoice.customer.phone)),
      e(View, { style: [s.section, s.row, s.head] },
        e(Text, { style: s.name }, "الصنف"), e(Text, { style: s.qty }, "الكمية"),
        e(Text, { style: s.price }, "سعر الوحدة"), e(Text, { style: s.amount }, "المبلغ")),
      ...invoice.items.map((item) =>
        e(View, { style: s.row, key: item.name },
          e(Text, { style: s.name }, item.name),
          // <Text>{item.qty}×</Text>
          e(Text, { style: s.qty }, item.qty, "×"),
          e(Text, { style: s.price }, money(item.price)),
          // <Text>{money(qty * price)} {currency}</Text>
          e(Text, { style: s.amount }, money(item.qty * item.price), " ", invoice.currency))),
      e(View, { style: s.totals },
        e(Text, null, "المجموع الفرعي: ", money(subtotal), " ", invoice.currency),
        // <Text>الخصم ({invoice.discount}%): -{money(discount)}</Text>
        e(Text, null, "الخصم (", invoice.discount, "%): -", money(discount)),
        // <Text>ضريبة القيمة المضافة ({invoice.vat}%): {money(vat)}</Text>
        e(Text, null, "ضريبة القيمة المضافة (", invoice.vat, "%): ", money(vat)),
        e(Text, { style: { fontSize: 13, fontWeight: "bold", marginTop: 4 } },
          "الإجمالي المستحق: ", money(subtotal - discount + vat), " ", invoice.currency)),
      e(Text, { style: [s.section, s.muted] }, "شكراً لتعاملكم معنا."),
      e(Text, {
        style: { position: "absolute", bottom: 24, left: 40, right: 40, fontSize: 8, color: "#999", textAlign: "center" },
        render: ({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`,
        fixed: true,
      })));
