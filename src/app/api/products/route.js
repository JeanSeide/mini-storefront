export async function GET() {
  const products = [
    { id: 'p1', name: 'Wireless Mouse', price: 45, category: 'Electronics', stock: 12 },
    { id: 'p2', name: 'Oak Bookshelf', price: 299, category: 'Furniture', stock: 4 },
    { id: 'p3', name: 'E-Reader Tablet', price: 180, category: 'Electronics', stock: 8 },
    { id: 'p4', name: 'Throw Blanket', price: 35, category: 'Home Goods', stock: 15 },
    { id: 'p5', name: 'Gaming Keyboard', price: 110, category: 'Electronics', stock: 6 },
    { id: 'p6', name: 'Office Lamp', price: 65, category: 'Home Goods', stock: 10 },
    { id: 'p7', name: 'Leather Sofa', price: 850, category: 'Furniture', stock: 2 },
    { id: 'p8', name: 'Webcam 4K', price: 95, category: 'Electronics', stock: 7 },
  ];
  return Response.json(products);
}