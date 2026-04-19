const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
  );

  const { data: rows = [], error } = await supabase
    .from('responses')
    .select('condition, product_type, position_chosen, item_id, item_name, time_ms');

  if (error) return res.status(500).json({ error: error.message });

  const total = rows.length;

  // Average decision time (seconds, 1 decimal)
  const times = rows.map(r => r.time_ms).filter(Boolean);
  const avg_sec = times.length
    ? Math.round(times.reduce((a, b) => a + b, 0) / times.length / 100) / 10
    : null;

  // Per condition + position breakdown (all 5 conditions)
  const byCondition = [];
  for (let c = 1; c <= 5; c++) {
    const maxPos = c <= 3 ? 8 : c === 4 ? 6 : 6;
    for (let p = 1; p <= maxPos; p++) {
      const count = rows.filter(r => r.condition === c && r.position_chosen === p).length;
      if (count > 0) byCondition.push({ condition: c, position_chosen: p, count });
    }
  }

  // Hotel conditions 1–3 only
  const hotelRows = rows.filter(r => r.condition <= 3);

  const byPosition = Array.from({ length: 8 }, (_, i) => {
    const count = hotelRows.filter(r => r.position_chosen === i + 1).length;
    return {
      position_chosen: i + 1,
      count,
      pct: hotelRows.length ? Math.round(count * 1000 / hotelRows.length) / 10 : 0,
    };
  });

  const hotelCounts = {};
  hotelRows.forEach(r => { hotelCounts[r.item_name] = (hotelCounts[r.item_name] || 0) + 1; });
  const byHotel = Object.entries(hotelCounts)
    .map(([hotel_name, count]) => ({
      hotel_name,
      count,
      pct: hotelRows.length ? Math.round(count * 1000 / hotelRows.length) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Focal hotel: The Roosevelt (item_id = 1), conditions 1–3
  const focalHotel = [1, 2, 3].map(cond => {
    const condRows = rows.filter(r => r.condition === cond);
    const chose = condRows.filter(r => r.item_id === 1).length;
    return {
      condition:   cond,
      chose_focal: chose,
      total:       condRows.length,
      pct_focal:   condRows.length ? Math.round(chose * 1000 / condRows.length) / 10 : 0,
    };
  });

  // Car (cond 4) and Package (cond 5) breakdowns
  const byCar     = buildItemCounts(rows.filter(r => r.condition === 4));
  const byPackage  = buildItemCounts(rows.filter(r => r.condition === 5));

  const condTotals = [1, 2, 3, 4, 5].map(c => ({
    condition: c,
    n: rows.filter(r => r.condition === c).length,
  }));

  res.status(200).json({
    total, avgTime: { avg_sec },
    byCondition, byPosition, byHotel, focalHotel,
    byCar, byPackage, condTotals,
  });
};

function buildItemCounts(rows) {
  const counts = {};
  rows.forEach(r => { counts[r.item_name] = (counts[r.item_name] || 0) + 1; });
  return Object.entries(counts)
    .map(([item_name, count]) => ({
      item_name, count,
      pct: rows.length ? Math.round(count * 1000 / rows.length) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count);
}
