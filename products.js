const products = [
  { id: 1, name: "Chuột", price: 150000, stock: 3 },
  { id: 2, name: "Bàn phím", price: 350000, stock: 7 },
];

function findProductById(id) {
  return products.find((product) => product.id === id);
}

function listProducts() {
  return products;
}


function totalPrice(products) {
  return products.reduce((total, product) => {
    return total + product.price;
  }, 0);
}

function getStockStats(products) {
  const productCount = products.length;

  const totalStock = products.reduce((total, product) => {
    return total + product.stock;
  }, 0);

  return {
    productCount,
    totalStock,
  };
}

module.exports = { findProductById, listProducts, totalPrice, getStockStats };

