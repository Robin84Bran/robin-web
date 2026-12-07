export function committedReturn(stockReturnPct, allocationPct) {
  return allocationPct === 0 ? 0 : stockReturnPct * allocationPct / 100;
}
