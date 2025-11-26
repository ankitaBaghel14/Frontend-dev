const inventory = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 3 },
  { id: 2, name: "Phone", category: "Electronics", price: 20000, stock: 10 },
  { id: 3, name: "Shirt", category: "Fashion", price: 1500, stock: 2 },
  { id: 4, name: "Shoes", category: "Fashion", price: 3000, stock: 15 },
  { id: 5, name: "Mixer", category: "Home", price: 2500, stock: 1 }
];
function getLowStockProducts() {
  return inventory.filter(p => p.stock < 5);
}
function sortProductsByPrice() {
  return [...inventory].sort((a, b) => a.price - b.price);
}
function calculateTotalInventoryValue() {
  return inventory.reduce((sum, p) => sum + p.price * p.stock, 0);
}
function groupByCategory() {
  return inventory.reduce((obj, p) => {
    if (!obj[p.category]) obj[p.category] = [];
    obj[p.category].push(p);
    return obj;
  }, {});
}
console.log(getLowStockProducts());
console.log(sortProductsByPrice());
console.log(calculateTotalInventoryValue());
console.log(groupByCategory());
