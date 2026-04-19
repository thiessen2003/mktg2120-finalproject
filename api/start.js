const { CONDITIONS } = require('./_data.js');

// Returns all 5 questions — every participant answers all of them (within-subjects)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const questions = Object.entries(CONDITIONS).map(([num, cond]) => ({
    condition:    Number(num),
    product_type: cond.product_type,
    sort_label:   cond.sort_label,
    context:      cond.context,
    instruction:  cond.instruction,
    label:        cond.label,
    items:        cond.items,
  }));

  res.status(200).json({ questions });
};
