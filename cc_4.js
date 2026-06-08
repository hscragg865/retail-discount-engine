// Retail Discount Engine: Dynamic Pricing Rules and Inventory Cycling

let products = [
  {
    name: "Laptop",
    category: "electronics",
    price: 999.99,
    inventory: 10
  },
  {
    name: "T-Shirt",
    category: "apparel",
    price: 24.99,
    inventory: 25
  },
  {
    name: "Apples",
    category: "groceries",
    price: 5.99,
    inventory: 40
  },
  {
    name: "Dish Soap",
    category: "household",
    price: 7.49,
    inventory: 30
  },
  {
    name: "Notebook",
    category: "school",
    price: 3.99,
    inventory: 50
  }
];

let customerType = "student";

// Use for...of to apply category discounts with a switch statement
for (let product of products) {
  let discountRate;

  switch (product.category) {
    case "electronics":
      discountRate = 0.20;
      break;
    case "apparel":
      discountRate = 0.15;
      break;
    case "groceries":
    case "household":
      discountRate = 0.10;
      break;
    default:
      discountRate = 0;
      break;
  }

  product.discountRate = discountRate;
  product.discountedPrice = product.price * (1 - discountRate);
}

// Use if...else if to apply customer type discount
let extraDiscountRate;

if (customerType === "student") {
  extraDiscountRate = 0.05;
} else if (customerType === "senior") {
  extraDiscountRate = 0.07;
} else {
  extraDiscountRate = 0;
}

// Simulate checkout process for 3 customers
for (let customerNumber = 1; customerNumber <= 3; customerNumber++) {
  let cartTotal = 0;

  console.log(`Customer ${customerNumber} Checkout:`);

  for (let product of products) {
    if (product.inventory > 0) {
      let finalPrice = product.discountedPrice * (1 - extraDiscountRate);

      cartTotal += finalPrice;
      product.inventory--;

      console.log(`${product.name}: $${finalPrice.toFixed(2)}`);
    }
  }

  console.log(`Customer ${customerNumber} Total: $${cartTotal.toFixed(2)}`);
  console.log("-------------------------");
}

// Use for...in to log key/value pairs for one product
console.log("Single Product Details:");

for (let key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

console.log("-------------------------");

// Use Object.entries() and destructuring to log all product info
console.log("Updated Product Inventory:");

for (let product of products) {
  for (let [key, value] of Object.entries(product)) {
    console.log(`${key}: ${value}`);
  }

  console.log("-------------------------");
}