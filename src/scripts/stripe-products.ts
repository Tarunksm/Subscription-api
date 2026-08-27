import stripe from "../lib/stripe.js";

const createStripeProducts = async () => {
  const product = await stripe.products.create({
    name: "Pro plan",
  });
  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: 99900,
    currency: "inr",
    recurring: {
      interval: "month",
    },
  });
  console.log("product created", product.id);
  console.log("price created", price.id);
};

createStripeProducts();
