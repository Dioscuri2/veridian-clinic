/**
 * SINGLE SOURCE OF TRUTH for Veridian blood panels and programmes.
 *
 * Rules (from the 2026-08-20 growth handover, adapted to verified reality):
 * - Supplier is Randox (ordered via Nexus). Panel codes and trade costs below
 *   were read from the LIVE Nexus catalogue on 2026-08-19 where
 *   `supplier.verified` is true. Do NOT add supplier codes or marker claims
 *   from memory, competitor sites, or old reseller catalogues (the LT843
 *   JUN24 PDF lists markers Randox no longer sells: Leptin, Resistin,
 *   ApoC-II/III).
 * - A panel with `supplier.verified: false` must NOT have its marker list
 *   rendered to patient-facing pages from this file until the Nexus audit
 *   confirms its composition. Prices are still authoritative.
 * - PAYMENTS RULE (Dr Tosin, 2026-08-20): ALL blood-test and service payments
 *   run through ThanksDoc, never build a new Stripe checkout flow for them.
 *   `thanksDocServiceId` is the canonical purchase route; /book redirects to
 *   the ThanksDoc clinic page (NEXT_PUBLIC_THANKSDOC_BOOKING_URL). The
 *   `checkoutTier` field references the LEGACY Stripe tierCatalog only so the
 *   build-time price-drift check keeps old copy honest while it still exists.
 * - Prices are retail GBP. Stripe amounts in app/api/checkout/route.ts must
 *   match `price` here (checked by scripts/check-panels.mjs at build time).
 * - The Randox blood draw fee (DRAW_FEE_PENCE) is paid by the patient on the day and is
 *   not Veridian revenue. All GP3-based panels are In Clinic draw only.
 */

export type SupplierOrderLine = {
  /** Randox Nexus catalogue code, e.g. "TBLHSC9_M", "OMEGA_6_3" */
  code: string;
  name: string;
  /** Trade cost in pence, as shown in Nexus "Your Price" */
  tradePence: number;
};

export type SupplierOrder = {
  /** True only when the composition was read from the live Nexus catalogue */
  verified: boolean;
  /** ISO date the composition was last verified against Nexus */
  verifiedOn?: string;
  lines: SupplierOrderLine[];
  notes?: string;
};

export type Panel = {
  slug: string;
  productName: string;
  positioningLine: string;
  /** Retail price in pence */
  pricePence: number;
  /** Route on veridianclinic.com; null if sold via checkout deep-link only */
  landingPage: string | null;
  /** LEGACY Stripe tier id (price-drift check only, do NOT build new Stripe flows) */
  checkoutTier: string | null;
  /** ThanksDoc service id: the CANONICAL payment route. null = service not yet created in ThanksDoc */
  thanksDocServiceId: number | null;
  targetKeyword: string;
  adGroup: string;
  status: "live" | "coming-soon";
  kind: "panel" | "programme" | "consultation";
  /** Female/male order compositions can differ (GP3 asymmetry) */
  supplier: {
    female?: SupplierOrder;
    male?: SupplierOrder;
    unisex?: SupplierOrder;
  };
};

const GBP = (pounds: number) => Math.round(pounds * 100);

export const PANELS: Panel[] = [
  // ── Tier 1 panels ────────────────────────────────────────────────
  {
    // Added 2026-12-25 on Dr Tosin's approval of the phase two ladder. The GP2 panel on
    // its own: no homocysteine, no glucose monitor, one 15 minute results consultation.
    // ThanksDoc service "Veridian Essential" (pay now, no appointment), created 2026-12-25.
    slug: "veridian-essential",
    productName: "Veridian Essential",
    positioningLine: "The core metabolic and heart panel",
    pricePence: GBP(295),
    landingPage: "/assessments",
    checkoutTier: null,
    thanksDocServiceId: null,
    targetKeyword: "metabolic blood test uk",
    adGroup: "Metabolic Blood Test",
    status: "live",
    kind: "panel",
    supplier: {
      male: {
        verified: true,
        verifiedOn: "2026-09-21",
        lines: [{ code: "HSC8M", name: "Advanced GP2 Male", tradePence: GBP(106.3) }],
        notes:
          "Order HSC8M ONLY. Do NOT add HOMO: homocysteine belongs to Veridian Complete, not Essential. Trade £106.30. Clinic (vein) draw only. Composition is the Baseline audit of 2026-09-21.",
      },
      female: {
        verified: true,
        verifiedOn: "2026-09-21",
        lines: [{ code: "HSC8F", name: "Advanced GP2 Female", tradePence: GBP(106.3) }],
        notes:
          "Order HSC8F ONLY. Do NOT add HOMO. Trade £106.30. Same as the male order except HSC8F carries CA-125 and drops TPSA.",
      },
    },
  },
  {
    slug: "metabolic-baseline",
    productName: "Veridian Complete",
    positioningLine: "The Cardiovascular & Metabolic Work-Up",
    pricePence: GBP(595),
    landingPage: "/assessments",
    checkoutTier: "baseline",
    thanksDocServiceId: 231,
    targetKeyword: "metabolic blood test uk",
    adGroup: "Metabolic Blood Test",
    status: "live",
    kind: "panel",
    supplier: {
      male: {
        verified: true,
        verifiedOn: "2026-09-21",
        lines: [
          { code: "HSC8M", name: "Advanced GP2 Male", tradePence: GBP(106.3) },
          { code: "HOMO", name: "Homocysteine", tradePence: GBP(40.5) },
        ],
        notes:
          "Trade £146.80, 75.3% margin at £595, the BEST in the range. Verified live in Nexus 2026-09-21. HSC8M covers every Baseline claim except homocysteine and hs-CRP: HbA1c, glucose, fasting insulin, C-peptide, ApoB with full lipids and ApoA-I ratio, ApoE, Lp(a), sdLDL, ALT, AST, GGT, bilirubin, albumin, kidney with eGFR, cystatin C, adiponectin, full thyroid with both antibodies, ferritin and full iron studies, vitamin D, uric acid, magnesium, FBC and urinalysis. HOMO is a genuine add-on and is NOT greyed out. hs-CRP IS INCLUDED. Corrected 2026-09-22: HSC8's live analyte list contains BOTH CRP and hsCRP. They grey out as add-ons because they are ALREADY IN the panel, not because they are blocked. An earlier reading of that greying was wrong. Do not add hsCRP as a separate line and do not weaken the hs-CRP claim. ⚠️ IN CLINIC ONLY: Nexus reports 'Unavailable for remote venous phlebotomy collection: (e) Too Many Sample Mediums' and 'Unavailable for home collection: (a) Required Test Kit Not Available'.",
      },
      female: {
        verified: true,
        verifiedOn: "2026-09-21",
        lines: [
          { code: "HSC8F", name: "Advanced GP2 Female", tradePence: GBP(106.3) },
          { code: "HOMO", name: "Homocysteine", tradePence: GBP(40.5) },
        ],
        notes:
          "Trade £146.80, 75.3% margin at £595. Identical to the male order except HSC8F carries CA-125 and drops TPSA. hs-CRP is already inside HSC8F, so never add it as a separate line. The order is In Clinic only.",
      },
    }, // NOT yet audited
  },
  {
    slug: "longevity-panel",
    productName: "Veridian Longevity Plus",
    positioningLine: "Our broadest blood panel",
    pricePence: GBP(795),
    landingPage: "/blood-tests/biological-age",
    checkoutTier: "longevity-panel",
    thanksDocServiceId: 232,
    targetKeyword: "biological age blood test uk",
    adGroup: "Health MOT",
    status: "live",
    kind: "panel",
    supplier: {
      female: {
        verified: true,
        verifiedOn: "2026-08-19",
        lines: [
          { code: "HSC9F", name: "Advanced GP3 Female", tradePence: GBP(185.9) },
          { code: "OMEGA_6_3", name: "Omega 3 Index", tradePence: GBP(56.5) },
          { code: "HOMO", name: "Homocysteine", tradePence: GBP(40.5) },
        ],
        notes:
          "HSC9F already contains Adiponectin, FSH, LH, Oestradiol, Progesterone, Prolactin, CA-125, C3, C4. HOMOCYSTEINE ADDED 2026-09-14: it is in NO Randox panel, only the standalone HOMO test, but the site has claimed it on this panel for months. Dr Tosin chose to make the claim true rather than retract it. It MUST be ticked on every Longevity order or the copy becomes false. Total trade £282.90, 64.4% margin at £795.",
      },
      male: {
        verified: true,
        verifiedOn: "2026-08-19",
        lines: [
          { code: "TBLHSC9_M", name: "Advanced GP3 Male (full hormone profile)", tradePence: GBP(185.9) },
          { code: "OMEGA_6_3", name: "Omega 3 Index", tradePence: GBP(56.5) },
          { code: "HOMO", name: "Homocysteine", tradePence: GBP(40.5) },
        ],
        notes:
          "Use TBLHSC9_M, NOT HSC9M: plain HSC9M has no sex hormones. Do NOT order GP3 + TBLHSC9 together (no deduplication, wastes ~£57). Adiponectin add-on (ADIP £98.10) decision pending with Dr Tosin, and if dropped, keep Adiponectin off male-facing copy. H. pylori, Anti-TTG, TAS, amylase, lipase, HbA1c and hs-CRP are already inside GP3, so Nexus greys them out as add-ons. HOMOCYSTEINE ADDED 2026-09-14 for the same reason as the female order: it is in no Randox panel and must be ticked every time. Total trade £282.90, 64.4% margin at £795.",
      },
    },
  },

  // ── Tier 2 targeted panels ───────────────────────────────────────
  {
    slug: "fatigue-energy",
    productName: "Energy & Fatigue",
    positioningLine: "Tired of Being Told You're Fine",
    pricePence: GBP(249),
    landingPage: "/blood-tests/fatigue-energy",
    checkoutTier: "fatigue-energy",
    thanksDocServiceId: 237,
    targetKeyword: "tired all the time blood tests normal",
    adGroup: "Tired Bloods Normal",
    status: "live",
    kind: "panel",
    supplier: {
      unisex: {
        verified: true,
        verifiedOn: "2026-08-21",
        lines: [
          { code: "HSC10", name: "Tired All The Time", tradePence: GBP(86.2) },
          { code: "URIC_ACID", name: "Uric Acid", tradePence: GBP(8.7) },
        ],
        notes:
          "Total trade £94.90, 61.9% margin at £249. Do NOT add INS (Insulin) or 25OH_VITD (Vitamin D): HSC10 already contains both, and ordering them on top wastes £59.60 per patient.",
      },
    },
  },
  {
    slug: "metabolic-weight",
    productName: "Weight & Metabolism",
    positioningLine: "Why Won't The Weight Budge?",
    pricePence: GBP(199),
    landingPage: "/blood-tests/metabolic-weight",
    checkoutTier: "metabolic-weight",
    thanksDocServiceId: 238,
    targetKeyword: "insulin resistance test uk",
    adGroup: "Insulin Resistance",
    status: "live",
    kind: "panel",
    supplier: {
      unisex: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "RP3", name: "Metabolic Syndrome Extended", tradePence: GBP(46) },
          { code: "RP4", name: "Thyroid", tradePence: GBP(18.2) },
          { code: "URIC_ACID", name: "Uric Acid", tradePence: GBP(8.7) },
        ],
        notes:
          "Trade £72.90, 63.4% margin at £199. REMOVED Fasting Insulin (INS £32.80) and Lp(a) (LPA £28.10): RP3 already contains both, plus Adiponectin, C-peptide, ApoB/ApoA-I/ApoE, sdLDL, CRP, glucose and HbA1c. Old order was £133.80. HOMA-IR is CALCULATED from RP3's fasting insulin and glucose, not a separate Randox line. RP3+RP4+URIC_ACID contain NO ALT and NO AST, so do not claim liver markers on this panel. Leptin and Resistin are NOT offered by Randox in any form.",
      },
    },
  },
  {
    slug: "cardiovascular-risk",
    productName: "Cardiovascular",
    positioningLine: "What Your Cholesterol Test Missed",
    pricePence: GBP(349),
    landingPage: "/blood-tests/cardiovascular-risk",
    checkoutTier: "cardiovascular-risk",
    thanksDocServiceId: 236,
    targetKeyword: "apob test uk",
    adGroup: "Metabolic Blood Test",
    status: "live",
    kind: "panel",
    supplier: {
      unisex: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "RP10", name: "Heart Health", tradePence: GBP(37.6) },
          { code: "HOMO", name: "Homocysteine", tradePence: GBP(40.5) },
          { code: "INS", name: "Fasting Insulin", tradePence: GBP(32.8) },
          { code: "HBA1_NEW", name: "HbA1c", tradePence: GBP(20.5) },
        ],
        notes:
          "Trade £131.40, 62.4% margin at £349. CORRECTED 2026-09-22: the separate hsCRP £14.00 line was REDUNDANT and has been removed. RP10's live analyte list in Nexus contains BOTH CRP and hsCRP, so we were paying £14 per order for a marker already in the panel. Our captured nexus-analytes.json listed only CRP for RP10, which is a gap in the captured data, not in the panel. The hs-CRP claim on this page is TRUE. REMOVED Lp(a) (LPA £28.10), ApoB (APO_B) and Small Dense LDL (SLDL): RP10 already contains all three, plus ApoA-I, ApoE, the ApoB/ApoA-I ratio, CRP and the full lipid profile. Old order was £199.00, then £124.90 without HbA1c. hsCRP is kept deliberately: RP10 carries standard CRP, not the high-sensitivity assay. RP10 contains NO HbA1c, so HBA1_NEW £20.50 was ADDED BACK on 2026-08-22 (Dr Tosin's call) to restore the HbA1c claim: 64.2% → 58.3% at an unchanged £349.",
      },
    },
  },
  {
    slug: "womens-hormones",
    productName: "Women's Health",
    positioningLine: "Is It My Hormones?",
    pricePence: GBP(375),
    landingPage: "/blood-tests/womens-hormones",
    checkoutTier: "womens-hormones",
    thanksDocServiceId: 234,
    targetKeyword: "hormone blood test women uk",
    adGroup: "Hormones",
    status: "live",
    kind: "panel",
    supplier: {
      female: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "HSC7F_RP7", name: "Standard Screen Plus Female, with Hormonal Health", tradePence: GBP(100.5) },
          { code: "LPA", name: "Lipoprotein (a)", tradePence: GBP(28.1) },
          { code: "INS", name: "Fasting Insulin", tradePence: GBP(32.8) },
        ],
        notes:
          "Trade £161.40, 57.0% margin at £375. REMOVED Vitamin D (25OH_VITD): HSC7F_RP7 already contains it. Old order was £188.20. HSC7F_RP7 gives total Testosterone, SHBG and FAI (Free Androgen Index), and free testosterone is CALCULATED from total T and SHBG, never directly assayed, so copy must say 'free testosterone (calculated)'. Also included: Oestradiol, FSH, LH, Progesterone, Prolactin, TSH/FT3/FT4 with Anti-Tg and Anti-TPO, full blood count, HbA1c, CA-125, liver, kidney and eGFR. Contains NO cortisol, so do not claim cortisol on this panel (CORTISOL is £32.40 if Dr Tosin wants the claim back).",
      },
    },
  },
  {
    slug: "mens-testosterone",
    productName: "Men's Health",
    positioningLine: "Running on Empty",
    pricePence: GBP(375),
    landingPage: "/blood-tests/mens-testosterone",
    checkoutTier: "mens-testosterone",
    thanksDocServiceId: 235,
    targetKeyword: "testosterone blood test uk",
    adGroup: "Hormones",
    status: "live",
    kind: "panel",
    supplier: {
      male: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "HSC7M_RP7", name: "Standard Screen Plus Male, with Hormonal Health", tradePence: GBP(100.5) },
          { code: "LPA", name: "Lipoprotein (a)", tradePence: GBP(28.1) },
          { code: "INS", name: "Fasting Insulin", tradePence: GBP(32.8) },
          { code: "DHEAS", name: "DHEA-S", tradePence: GBP(16) },
          { code: "CORTISOL", name: "Cortisol (single morning serum sample)", tradePence: GBP(32.4) },
        ],
        notes:
          "Trade £209.80, 44.1% margin at £375. REPRICED 325 to 375 on 2026-09-16: at £325 this was the thinnest margin in the range (35.4%) and men were paying £50 LESS than Women's Health for a panel costing £48 MORE. The extra cost is entirely DHEAS £16.00 + CORTISOL £32.40, added back on 2026-08-22 to keep the adrenal/androgen story. Composition was already audited clean, so price was the only lever. £375 also undercuts Randox Everyman Complete at £416, which charges £65 extra for a GP consultation we include. HSC7M_RP7 contains neither, so both are genuine additions. CORTISOL is a SINGLE MORNING SERUM cortisol, copy must say so and must NEVER imply a cortisol awakening response, a diurnal/circadian pattern, a curve, a rhythm, or any multi-sample or salivary protocol. REMOVED Free Testosterone (FREE_TEST £30.30): HSC7M_RP7 contains total Testosterone, SHBG and FAI (Free Androgen Index), so free testosterone is CALCULATED from total T and SHBG, never a directly measured assay. Copy must say 'free testosterone (calculated)'. Old order was £191.70. Also included: FSH, LH, Prolactin, Oestradiol, TSH/FT3/FT4 with Anti-Tg and Anti-TPO, full blood count, HbA1c, TPSA, Vitamin D, liver, kidney and eGFR. HSC7M_RP7 itself carries NO DHEA-S and NO cortisol, so both are bought as the separate DHEAS and CORTISOL lines above, and the claims stand only for as long as those lines stay on the order.",
      },
    },
  },
  {
    slug: "optimiser-baseline",
    productName: "Performance",
    positioningLine: "The Optimiser's Baseline",
    pricePence: GBP(549),
    landingPage: "/blood-tests/optimiser-baseline",
    checkoutTier: "optimiser-baseline",
    thanksDocServiceId: 239,
    targetKeyword: "executive health screening london",
    adGroup: "Health MOT",
    status: "live",
    kind: "panel",
    // REPRICED 2026-08-22: £449 → £549, and a targeted GP consultation to go
    // through the results is now INCLUDED in the price alongside the written
    // report. Lab trade is unchanged at £289.20, so the headline figure is
    // 47.3% against lab cost only, it does NOT account for the clinician time
    // now bundled in, so it is NOT comparable with the blood-only panels.
    supplier: {
      female: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "HSC8F", name: "Advanced GP2 Female", tradePence: GBP(106.3) },
          { code: "HSC12", name: "Sports Performance", tradePence: GBP(134) },
          { code: "IGF1", name: "Insulin-like Growth Factor-1", tradePence: GBP(48.9) },
        ],
        notes:
          "Trade £289.20, 47.3% margin at £549 (repriced from £449 on 2026-08-22). That 47.3% is against LAB COST ONLY and does NOT account for the targeted GP consultation now bundled into the price, so it is not comparable with the blood-only panels. NOTHING removed: verified as no waste, do NOT 'optimise' this order later. HSC8F and HSC12 share 39 analytes, but HSC8F's 10 unique lines are exactly what this page sells: Adiponectin, Insulin, C-peptide, Cystatin C, ApoE, Lp(a), sdLDL, Anti-Tg and Anti-TPO, plus CA-125. NOTE: ApoB is in BOTH panels, so the old 'ApoB is unique to HSC8' assumption was wrong. HSC12 'Sports Performance' is CONFIRMED to contain CORTISOL and DHEAS, so the page's morning-cortisol and DHEA-S claims are verified; HSC12 also brings total Testosterone, SHBG, FAI, LH, CK, CK-MB, myoglobin, Total Antioxidant Status, B12 and folate. IGF-1 is in neither, so IGF1 £48.90 is required. Neither panel contains FSH, so do not claim FSH on this panel.",
      },
      male: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "HSC8M", name: "Advanced GP2 Male", tradePence: GBP(106.3) },
          { code: "HSC12", name: "Sports Performance", tradePence: GBP(134) },
          { code: "IGF1", name: "Insulin-like Growth Factor-1", tradePence: GBP(48.9) },
        ],
        notes:
          "Trade £289.20, 47.3% margin at £549 (repriced from £449 on 2026-08-22). That 47.3% is against LAB COST ONLY and does NOT account for the targeted GP consultation now bundled into the price, so it is not comparable with the blood-only panels. NOTHING removed: verified as no waste, do NOT 'optimise' this order later. HSC8M and HSC12 share 39 analytes, but HSC8M's 10 unique lines are exactly what this page sells: Adiponectin, Insulin, C-peptide, Cystatin C, ApoE, Lp(a), sdLDL, Anti-Tg and Anti-TPO, plus TPSA. NOTE: ApoB is in BOTH panels, so the old 'ApoB is unique to HSC8' assumption was wrong. HSC12 'Sports Performance' is CONFIRMED to contain CORTISOL and DHEAS, so the page's morning-cortisol and DHEA-S claims are verified; HSC12 also brings total Testosterone, SHBG, FAI, LH, CK, CK-MB, myoglobin, Total Antioxidant Status, B12 and folate. IGF-1 is in neither, so IGF1 £48.90 is required. Neither panel contains FSH, so do not claim FSH on this panel.",
      },
    },
  },
  {
    slug: "micronutrient-panel",
    productName: "Micronutrient Panel",
    positioningLine: "The 17-Marker Micronutrient Audit",
    pricePence: GBP(295),
    landingPage: "/micronutrient-test",
    checkoutTier: "micronutrient-panel",
    thanksDocServiceId: 318,
    targetKeyword: "micronutrient blood test uk",
    adGroup: "Micronutrients",
    status: "live",
    kind: "panel",
    supplier: {
      unisex: {
        verified: true,
        verifiedOn: "2026-08-19",
        lines: [
          { code: "RP30", name: "Extended Vitamins & Minerals", tradePence: GBP(131.5) },
          { code: "hsCRP", name: "hs-CRP", tradePence: GBP(14) },
        ],
        notes:
          "Trade £145.50 → 51% margin at £295. Iodine is NOT available from Randox in any form, never claim it. In Clinic draw only; £30 Randox phlebotomy fee on the day.",
      },
    },
  },
  {
    slug: "micronutrient-panel-selenium",
    productName: "Micronutrient Panel + Red Cell Selenium",
    positioningLine: "The Micronutrient Audit, plus selenium status",
    pricePence: GBP(335),
    landingPage: "/micronutrient-test",
    checkoutTier: "micronutrient-panel-selenium",
    thanksDocServiceId: 319,
    targetKeyword: "selenium blood test uk",
    adGroup: "Micronutrients",
    status: "live",
    kind: "panel",
    supplier: {
      unisex: {
        verified: true,
        verifiedOn: "2026-08-19",
        lines: [
          { code: "RP30", name: "Extended Vitamins & Minerals", tradePence: GBP(131.5) },
          { code: "hsCRP", name: "hs-CRP", tradePence: GBP(14) },
          { code: "RED_CELL_SELENIUM", name: "Red Cell Selenium", tradePence: GBP(54.4) },
        ],
        notes:
          "Selenium upgrade deliberately sold below its £54.40 cost (charged £40), absorbed by base margin, Dr Tosin approved 2026-08-19.",
      },
    },
  },
  {
    slug: "perimenopause-panel",
    productName: "Perimenopause Panel",
    positioningLine: "The Perimenopause Blood Audit",
    pricePence: GBP(375),
    landingPage: null, // no dedicated page yet; sold via checkout deep-link
    checkoutTier: "perimenopause-panel",
    thanksDocServiceId: 229,
    targetKeyword: "perimenopause blood test uk",
    adGroup: "Hormones",
    status: "live",
    kind: "panel",
    supplier: {
      female: {
        verified: true,
        verifiedOn: "2026-08-22",
        lines: [
          { code: "HSC9F", name: "Advanced GP3 Female", tradePence: GBP(185.9) },
          { code: "DHEAS", name: "DHEA-S", tradePence: GBP(16) },
        ],
        notes:
          "Repriced £295 → £375 on 2026-08-21 to match the Women's Health headline price. Trade £201.90, 46.2% margin at £375. REMOVED Free Testosterone (FREE_TEST £30.30): HSC9F contains total Testosterone, SHBG and FAI (Free Androgen Index), so free testosterone is CALCULATED from total T and SHBG, not a directly measured assay, copy must say 'free testosterone (calculated)'. Old order was £232.20. DHEA-S is genuinely absent from HSC9F, so DHEAS £16.00 stays. This still does not match Women's Health's margin at the same price because Women's Health runs on the cheaper HSC7F_RP7 £100.50 bundle. Checkout copy listing H. pylori and Anti-TTG is ACCURATE (both are in HSC9F). HSC9F contains NO cortisol.",
      },
    },
  },

  // ── Programmes & consultations ───────────────────────────────────
  {
    slug: "metabolic-discovery",
    productName: "Personal Health Review",
    positioningLine: "30-minute GP consultation and written Personal Health Blueprint",
    pricePence: GBP(127),
    landingPage: "/discovery-call",
    checkoutTier: "discovery",
    thanksDocServiceId: 136,
    targetKeyword: "private gp consultation uk",
    adGroup: "Brand",
    status: "live",
    kind: "consultation",
    supplier: {},
  },
  {
    slug: "gp-consultation-15",
    productName: "Private GP Consultation, 15 minutes",
    positioningLine: "15-minute GP video consultation",
    pricePence: GBP(59),
    landingPage: "/gp-consultations",
    checkoutTier: "gp-consultation-15",
    thanksDocServiceId: 334,
    targetKeyword: "private gp video consultation uk",
    adGroup: "Private GP",
    status: "live",
    kind: "consultation",
    supplier: {},
  },
  {
    slug: "gp-consultation-20",
    productName: "Private GP Consultation, 20 minutes",
    positioningLine: "20-minute GP video consultation",
    pricePence: GBP(89),
    landingPage: "/gp-consultations",
    checkoutTier: "gp-consultation-20",
    thanksDocServiceId: 335,
    targetKeyword: "private gp appointment uk",
    adGroup: "Private GP",
    status: "live",
    kind: "consultation",
    supplier: {},
  },
  {
    slug: "twelve-week-reset",
    productName: "12-Week Metabolic Reset",
    positioningLine: "Structured remission-focused programme, CGM included",
    pricePence: GBP(1895),
    landingPage: "/assessments",
    checkoutTier: "programme",
    thanksDocServiceId: 230,
    targetKeyword: "type 2 diabetes remission programme private",
    adGroup: "Programmes",
    status: "live",
    kind: "programme",
    supplier: {},
  },
  {
    slug: "executive-healthspan",
    productName: "Executive Healthspan",
    positioningLine: "The Executive Health Audit",
    pricePence: 0, // price not published
    landingPage: "/executive-waitlist",
    checkoutTier: null,
    thanksDocServiceId: null,
    targetKeyword: "executive health assessment london",
    adGroup: "Health MOT",
    status: "coming-soon",
    kind: "programme",
    supplier: {},
  },
];

export const getPanel = (slug: string): Panel | undefined =>
  PANELS.find((p) => p.slug === slug);

export const formatPrice = (p: Panel): string =>
  `£${(p.pricePence / 100).toLocaleString("en-GB")}`;

/**
 * CLINIC BLOOD DRAW (decision by Dr Tosin 2026-12-18: clinic draw only, no home or
 * postal kits for now). The fee is unavoidable, so UK consumer law needs it in the
 * total we show, next to every panel price.
 *
 * CONFIRM BEFORE GO-LIVE: £30 is from the November 2025 Randox trade schedule. Randox
 * quoted £36.60 per clinic appointment on another account on 2026-11-05. Change it here only.
 */
export const DRAW_FEE_PENCE = GBP(30);
const pounds = (pence: number) =>
  `£${(pence / 100).toLocaleString("en-GB", { minimumFractionDigits: pence % 100 ? 2 : 0 })}`;
export const DRAW_FEE = pounds(DRAW_FEE_PENCE);

/** What the patient pays in all: the panel plus one clinic blood draw. */
export const totalPrice = (p: Panel): string => pounds(p.pricePence + DRAW_FEE_PENCE);

/** Panel slug -> total price, for running copy: the patient-facing price everywhere on the site. */
export const TOTAL: Record<string, string> = Object.fromEntries(
  PANELS.filter((p) => p.kind === "panel").map((p) => [p.slug, totalPrice(p)])
);

/** The price line shown wherever a panel can be booked. */
export const priceBreakdown = (p: Panel): string =>
  `${formatPrice(p)} when you book, plus ${DRAW_FEE} paid to Randox at your blood draw`;

export const COLLECTION_METHOD =
  "Blood taken from a vein by a trained professional at a Randox clinic. This panel cannot be done with a home kit.";
/** Per-panel preparation. Only what is recorded for that panel; everything else is confirmed at arrangement. */
export const collectionPrep = (slug: string): string =>
  slug.startsWith("micronutrient")
    ? "You need to fast before this sample. We confirm how long when we arrange it."
    : slug === "mens-testosterone" || slug === "optimiser-baseline"
      ? "This needs a morning appointment. We will also confirm whether you need to fast."
      : "We will confirm whether you need to fast when we arrange your sample.";
export const COLLECTION_PAYMENT =
  `You pay the ${DRAW_FEE} blood draw fee to Randox on the day. The clinic's location is confirmed when we arrange your sample, and you may need to travel.`;

/**
 * RESULTS CONSULTATION IS BUNDLED INTO EVERY BLOOD PANEL (decision 2026-09-22).
 *
 * Every panel price now includes a 15 minute results consultation with Dr Taiwo
 * on top of the written GP interpretation. This costs clinic TIME, not lab spend,
 * so the trade costs and margins recorded against each product are unchanged.
 *
 * Why: Randox Everyman/Everywoman Complete is £416 with a Scientific Advisor and
 * charges £65 extra for a GP consultation, so £481 to actually speak to a doctor.
 * Veridian was £375 plus a separate £149 results consult = £524, i.e. £43 DEARER
 * for the one thing we claim as our whole differentiator. Bundling reverses that.
 *
 * Consequence to hold on to: "a named GP" is now something the patient can book,
 * not a claim. Any copy that says a results consultation is "available separately"
 * or "can be booked separately" is now WRONG and must say included.
 *
 * ThanksDoc service 240 (GP Results Consultation, £149) stays live for patients
 * whose bloods were taken elsewhere. That is a different product: it is scoped in
 * its own description to Veridian blood test patients, so if it is to serve
 * external results it needs rewording first.
 */

/** Trade cost in pence for one supplier order (sum of lines). */
export const tradePence = (o: SupplierOrder): number =>
  o.lines.reduce((s, l) => s + l.tradePence, 0);

// ── Booking links ────────────────────────────────────────────────
// Discount codes are entered by the patient in the "Promo code" box on the
// ThanksDoc booking form, so every product CTA must use a per-service link.
//
// The old per-doctor ids and the NEXT_PUBLIC_THANKSDOC_BOOKING_URL clinic page
// were removed on 2026-11-09: they pointed at notes.thanksdoc.co.uk, which the
// platform migration killed. The new platform addresses services by slug, not
// by numeric id, and has no working clinic-wide booking page.

/**
 * Canonical ThanksDoc booking URL. With a service id it returns the per-service,
 * per-doctor link (service and doctor preselected, discount code box present).
 * Without one it falls back to the generic clinic booking page.
 */
/**
 * ✅ RESTORED 2026-11-09: ThanksDoc online booking is BACK, on the new platform.
 *
 * The 2026-11-04 interim routed every booking CTA to WhatsApp because the
 * clinic was compliance-locked and every `notes.thanksdoc.co.uk` link served a
 * dead "Booking Page Has Moved" page. Compliance passed on 2026-11-09 (24/24)
 * and booking works again, but on a DIFFERENT host and a DIFFERENT URL shape.
 *
 * 🪤 Routing is now PER SERVICE, not a single global flag, because only the
 * four GP consultations are Active on ThanksDoc. The 21 blood panels and the
 * programmes are still Inactive, and their booking page tells a patient
 * "That service is not available online" — which is worse than WhatsApp. So a
 * service appears in THANKSDOC_BOOKING_SLUG only once it is Active on
 * ThanksDoc; everything else keeps falling back to WhatsApp.
 *
 * TO ADD A SERVICE: activate it in the ThanksDoc dashboard, copy its "Open
 * booking link" slug, and add one line below. Do not guess the slug.
 *
 * 🪤 `https://my.thanksdoc.co.uk/book/veridian` is NOT a valid page despite
 * returning HTTP 200 (it is client rendered and soft-404s). Only the
 * per-service `/book/s/veridian/<slug>` form works.
 */
const THANKSDOC_BOOKING_HOST = "https://my.thanksdoc.co.uk";

/**
 * Panel slug -> ThanksDoc booking slug. ONLY services verified Active in the
 * ThanksDoc dashboard (GP consultations 2026-11-09, panels 2026-11-15). Adding a slug here sends live patients
 * there, so verify the service is Active first.
 */
const THANKSDOC_BOOKING_SLUG: Record<string, string> = {
  // Activated 2026-12-23 at £127. QUIZRATE takes £30 off at the payment step.
  "metabolic-discovery": "discovery-core",
  "gp-consultation-15": "private-gp-consultation-15-minutes",
  "gp-consultation-20": "private-gp-consultation-20-minutes",
  // Blood-test panels: activated in ThanksDoc 2026-11-15 as "Pay now, no
  // appointment slot" services. Slugs copied from each service's booking link.
  "veridian-essential": "veridian-essential",
  "metabolic-baseline": "veridian-baseline",
  "longevity-panel": "veridian-longevity-panel-biological-age-audit",
  "fatigue-energy": "fatigue-energy-deep-screen",
  "metabolic-weight": "metabolic-weight-resistance-panel",
  "cardiovascular-risk": "cardiovascular-risk-panel",
  "womens-hormones": "womens-hormone-perimenopause-panel",
  "mens-testosterone": "mens-testosterone-hormone-panel",
  "optimiser-baseline": "optimiser-baseline-performance-longevity-panel",
  "micronutrient-panel": "micronutrient-panel",
  "micronutrient-panel-selenium": "micronutrient-panel-plus-red-cell-selenium",
  "perimenopause-panel": "veridian-women-s-advanced-health-panel",
};

/** Same mapping keyed by the legacy numeric service id, for thanksDocBookingUrl. */
const THANKSDOC_SLUG_BY_SERVICE_ID: Record<number, string> = {
  136: "discovery-core",
  334: "private-gp-consultation-15-minutes",
  335: "private-gp-consultation-20-minutes",
  231: "veridian-baseline",
  232: "veridian-longevity-panel-biological-age-audit",
  237: "fatigue-energy-deep-screen",
  238: "metabolic-weight-resistance-panel",
  236: "cardiovascular-risk-panel",
  234: "womens-hormone-perimenopause-panel",
  235: "mens-testosterone-hormone-panel",
  239: "optimiser-baseline-performance-longevity-panel",
  318: "micronutrient-panel",
  319: "micronutrient-panel-plus-red-cell-selenium",
  229: "veridian-women-s-advanced-health-panel",
};

/**
 * Per-service booking URL. `ref` is echoed back to us in the ThanksDoc booking
 * webhook and the post-booking redirect, so it is the campaign attribution tag.
 */
export const thanksDocServiceUrl = (bookingSlug: string, ref?: string): string =>
  `${THANKSDOC_BOOKING_HOST}/book/s/veridian/${bookingSlug}` +
  (ref ? `?ref=${encodeURIComponent(ref)}` : "");

const WHATSAPP_BOOKING_NUMBER = "442036339518";

/** WhatsApp deep link, prefilled so the patient does not have to explain. */
const whatsAppBookingUrl = (what?: string): string =>
  `https://wa.me/${WHATSAPP_BOOKING_NUMBER}?text=${encodeURIComponent(
    what
      ? `Hi, I would like to book the ${what}.`
      : "Hi, I would like to book an appointment."
  )}`;

/**
 * Readable label for the WhatsApp prefill. Panel productNames are short labels
 * ("Cardiovascular", "Performance"), so "the Cardiovascular." reads wrong, so
 * append "panel" for panels, leave consultations and programmes as they are.
 */
const bookingLabel = (panel?: Panel): string | undefined => {
  if (!panel) return undefined;
  const name = panel.productName;
  // Some productNames already carry the word ("Veridian Longevity Plus"); do not double it.
  return panel.kind === "panel" && !/panel/i.test(name) ? `${name} panel` : name;
};

/** Readable label for a ThanksDoc service id, for the WhatsApp prefill. */
const labelForServiceId = (serviceId?: number | null): string | undefined => {
  if (!serviceId) return undefined;
  if (serviceId === WEIGHT_LOSS_CONSULTATION_SERVICE_ID) return "Weight Loss Consultation";
  return bookingLabel(PANELS.find(p => p.thanksDocServiceId === serviceId));
};

export const thanksDocBookingUrl = (serviceId?: number | null): string => {
  const bookingSlug = serviceId ? THANKSDOC_SLUG_BY_SERVICE_ID[serviceId] : undefined;
  return bookingSlug
    ? thanksDocServiceUrl(bookingSlug)
    : whatsAppBookingUrl(labelForServiceId(serviceId));
};

/**
 * Telephone GP consultations. ThanksDoc services with no panels.ts entry; both
 * slugs verified Active and offering slots on the public booking page 2026-11-15.
 */
export const TELEPHONE_BOOK_15 = thanksDocServiceUrl("private-gp-consultation-by-telephone-15-minutes");
export const TELEPHONE_BOOK_20 = thanksDocServiceUrl("private-gp-consultation-by-telephone-20-minutes");

/** Legacy /book?tier= values that are not panel slugs. */
const TIER_ALIASES: Record<string, string> = {
  discovery: "metabolic-discovery",
  "discovery-quiz": "metabolic-discovery",
  baseline: "metabolic-baseline",
  programme: "twelve-week-reset",
};

/** Resolve a /book?tier= value (slug or legacy alias) to a panel. */
export const panelForTier = (tier: string): Panel | undefined =>
  getPanel(TIER_ALIASES[tier] ?? tier);

/** Booking URL for a panel slug or legacy tier value. Falls back to the clinic page. */
export const bookUrl = (tier: string, ref?: string): string => {
  const panel = panelForTier(tier);
  const bookingSlug = panel ? THANKSDOC_BOOKING_SLUG[panel.slug] : undefined;
  return bookingSlug
    ? thanksDocServiceUrl(bookingSlug, ref)
    : whatsAppBookingUrl(bookingLabel(panel));
};

/** Weight Loss Consultation is a ThanksDoc service with no panels.ts entry. */
export const WEIGHT_LOSS_CONSULTATION_SERVICE_ID = 138;
