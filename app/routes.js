import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("cart", "routes/cart.jsx"),
  route("desserts/add", "routes/add.jsx"),
  route("desserts/:id", "routes/dessert.jsx"),
  route("desserts/:id/edit", "routes/edit.jsx"),
];
