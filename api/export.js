const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
  );

  const { data: rows, error } = await supabase
    .from('responses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) return res.status(500).json({ error: error.message });

  const headers = [
    'id', 'session_id', 'condition', 'product_type',
    'position_chosen', 'item_id', 'item_name',
    'time_ms', 'scroll_max_pct', 'created_at',
  ];

  const escape = v => {
    if (v == null) return '';
    const s = String(v);
    return s.includes(',') || s.includes('"') || s.includes('\n')
      ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const csv = [
    headers.join(','),
    ...(rows ?? []).map(r => headers.map(h => escape(r[h])).join(',')),
  ].join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="experiment_responses.csv"');
  res.status(200).send(csv);
};
