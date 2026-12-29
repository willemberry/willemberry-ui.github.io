export const FIT_WEIGHTS = {
  sector: 30,
  checkSize: 25,
  geography: 15,
  strategy: 30,
};

export function computeFitScore(gpProfile, lp) {
  let raw = 0;
  let maxRaw =
    FIT_WEIGHTS.sector +
    FIT_WEIGHTS.checkSize +
    FIT_WEIGHTS.geography +
    FIT_WEIGHTS.strategy;
  const reasons = [];

  // Strategy match (+30)
  const strategyMatch = lp.strategies.some(
    (s) => s.toLowerCase() === gpProfile.strategy.toLowerCase()
  );
  if (strategyMatch) {
    raw += FIT_WEIGHTS.strategy;
    reasons.push({ ok: true, label: "Strategy", text: `Matches strategy: ${gpProfile.strategy}` });
  } else {
    reasons.push({ ok: false, label: "Strategy", text: `LP targets ${lp.strategies.join(", ")} — no ${gpProfile.strategy} mandate` });
  }

  // Sector match (+30)
  const gpSectors = gpProfile.sectors || [];
  const overlapSectors = gpSectors.filter((s) => lp.sectors.includes(s));
  if (overlapSectors.length > 0) {
    const ratio = overlapSectors.length / Math.max(gpSectors.length, 1);
    raw += FIT_WEIGHTS.sector * ratio;
    reasons.push({ ok: true, label: "Sector", text: `Matches sector${overlapSectors.length > 1 ? "s" : ""}: ${overlapSectors.join(", ")}` });
  } else {
    reasons.push({ ok: false, label: "Sector", text: `No sector overlap — LP targets ${lp.sectors.slice(0, 3).join(", ")}` });
  }

  // Check size overlap (+25)
  const gpMin = gpProfile.checkMin || 0;
  const gpMax = gpProfile.checkMax || 999;
  const overlap = Math.min(gpMax, lp.checkMax) - Math.max(gpMin, lp.checkMin);
  const range = Math.max(lp.checkMax - lp.checkMin, 1);
  if (overlap > 0) {
    const ratio = Math.min(overlap / range, 1);
    raw += FIT_WEIGHTS.checkSize * ratio;
    reasons.push({ ok: true, label: "Check Size", text: `Check size aligned: $${lp.checkMin}-${lp.checkMax}M overlaps GP range` });
  } else {
    reasons.push({ ok: false, label: "Check Size", text: `Check size mismatch — LP range $${lp.checkMin}-${lp.checkMax}M` });
  }

  // Geography match (+15)
  const geoMatch = lp.geographies.some(
    (g) => g.toLowerCase() === gpProfile.geography.toLowerCase() || g.toLowerCase() === "global"
  );
  if (geoMatch) {
    raw += FIT_WEIGHTS.geography;
    reasons.push({ ok: true, label: "Geography", text: `Geography match: ${gpProfile.geography}` });
  } else {
    reasons.push({ ok: false, label: "Geography", text: `Geography mismatch — LP targets ${lp.geographies.join(", ")}` });
  }

  const score = Math.round((raw / maxRaw) * 100);
  return { score, reasons, lp };
}

