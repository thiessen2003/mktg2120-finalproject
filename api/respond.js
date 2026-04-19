const { createClient } = require('@supabase/supabase-js');
const { CONDITIONS } = require('./_data.js');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
  );

  const { session_id, condition, position_chosen, item_id, item_name, time_ms, scroll_max_pct } = req.body ?? {};

  const cond = CONDITIONS[condition];

  const { error } = await supabase.from('responses').insert({
    session_id,
    condition:       Number(condition),
    product_type:    cond?.product_type ?? 'unknown',
    position_chosen: Number(position_chosen),
    item_id:         Number(item_id),
    item_name,
    time_ms:         Number(time_ms),
    scroll_max_pct:  Number(scroll_max_pct),
  });

  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json({ ok: true });
};
