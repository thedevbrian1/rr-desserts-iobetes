import { X } from "lucide-react";
import { getSession } from "../.server/session";
import { desserts } from "../desserts";

export async function loader({ request }) {
  let session = await getSession(request.headers.get("Cookie"));

  let cartItems = session.get("cartItems") || [];

  let cartProducts = cartItems.map((item) => {
    let matchedProduct = desserts.find(
      (dessert) => Number(item.id) === dessert.id
    );

    let matchedProductWithQuantity = {
      ...matchedProduct,
      quantity: item.quantity,
    };

    return matchedProductWithQuantity;
  });

  console.log({ cartProducts });

  return { cartProducts };
}

export default function Cart({ loaderData }) {
  let { cartProducts } = loaderData;
  return (
    <main className="px-6 max-w-5xl mx-auto mt-20">
      <div className="flex gap-4 items-center">
        <h1 className="text-4xl font-bold">Cart</h1>
        <span className="text-2xl">({cartProducts.length})</span>
      </div>
      <ul className="space-y-4 mt-8">
        {cartProducts.map((item) => (
          <li key={item.id}>
            <CartItem
              name={item.name}
              imageSrc={item.image.thumbnail}
              quantity={item.quantity}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}

function CartItem({ name, imageSrc, quantity }) {
  return (
    <div className="flex gap-4 items-center justify-between border border-gray-500 p-4 rounded-lg lg:max-w-2xl">
      <div className="flex gap-4 items-cente">
        <div className="order-1">
          <h2>{name}</h2>
          <div className="flex gap-2 items-center mt-4">
            <button className="bg-gray-600 hover:bg-gray-800 active:scale-[.97] transition ease-in-out duration-300 px-6 py-2">
              -
            </button>
            <span>{quantity}</span>
            <button className="bg-gray-600 hover:bg-gray-800 active:scale-[.97] transition ease-in-out duration-300  px-6 py-2">
              +
            </button>
          </div>
        </div>
        <div>
          <img src={imageSrc} alt={`Image of ${name}`} className="rounded-md" />
        </div>
      </div>

      <button className="order-2">
        <X className="text-red-500 hover:text-red-700 active:scale-[.97] transition ease-in-out duration-300" />
      </button>
    </div>
  );
}
