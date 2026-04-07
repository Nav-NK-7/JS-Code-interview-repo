const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];
const orders = [
  { userId: 1, product: "Book" },
  { userId: 2, product: "Pen" },
  { userId: 1, product: "Pencil" },
];

const result = users.map((user) => {
  return {
    name: user.name,
    // Filter orders for this user and extract only the product names
    orders: orders
      .filter((order) => order.userId === user.id)
      .map((order) => order.product),
  };
});

console.log(result);

// Expected O/P:
// [
// { name: 'Alice', orders: ['Book', 'Pencil'] },
// { name: 'Bob', orders: ['Pen'] }
// ]
