const { createClient } = require('@supabase/supabase-js');
const { CONDITIONS } = require('./_data.js');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
  );

  let conditionNum = 1;
  try {
    const { count } = await supabase
      .from('responses')
      .select('*', { count: 'exact', head: true });
    conditionNum = ((count ?? 0) % 5) + 1;
  } catch (_) { /* fallback to condition 1 */ }

  const cond = CONDITIONS[conditionNum];

  res.status(200).json({
    condition:    conditionNum,
    product_type: cond.product_type,
    sort_label:   cond.sort_label,
    context:      cond.context,
    label:        cond.label,
    items:        cond.items,
  });
};
