import { COLLECTION_METHOD, COLLECTION_PAYMENT, DRAW_FEE, collectionPrep, getPanel, priceBreakdown, totalPrice } from "@/data/panels";

/** What one panel costs in all and how its sample is taken. Shown wherever a panel can be booked. */
export default function PanelCost({ slug, dark = false }: { slug: string; dark?: boolean }) {
  const panel = getPanel(slug)!;
  const text = dark ? "rgba(246,241,232,.8)" : "var(--sl2)";
  return (
    <div style={{ padding: "18px 20px", background: dark ? "rgba(246,241,232,.07)" : "var(--iv)", border: dark ? "1px solid rgba(246,241,232,.14)" : "1px solid rgba(0,0,0,.08)" }}>
      <p style={{ fontSize: ".95rem", fontWeight: 600, color: dark ? "var(--go)" : "var(--fo)", lineHeight: 1.5 }}>{totalPrice(panel)} total</p>
      <p style={{ fontSize: ".85rem", color: text, lineHeight: 1.7, marginBottom: 12 }}>{priceBreakdown(panel)}.</p>
      <p style={{ fontSize: ".85rem", fontWeight: 600, color: dark ? "var(--iv)" : "var(--sl)", marginBottom: 2 }}>How your sample is taken</p>
      <p style={{ fontSize: ".85rem", color: text, lineHeight: 1.7 }}>{COLLECTION_METHOD} {collectionPrep(slug)} {COLLECTION_PAYMENT}</p>
    </div>
  );
}

/** For pages that quote panel prices in running copy. */
export function TotalsNote() {
  return (
    <p style={{ fontSize: ".85rem", color: "var(--sl2)", lineHeight: 1.7 }}>
      Prices shown are totals. They include the {DRAW_FEE} blood draw fee, which you pay to Randox at the clinic. You pay the rest when you book. Samples are taken from a vein at a Randox clinic, not with a home kit.
    </p>
  );
}
