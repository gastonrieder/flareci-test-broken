function total(items) {
  // The bug: it ignores the quantity.
  return items.reduce((sum, item) => sum + item.price, 0);
}

module.exports = { total };
