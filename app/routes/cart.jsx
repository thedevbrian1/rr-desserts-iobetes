import { ArrowLeft, X } from "lucide-react";
import { commitSession, getSession } from "../.server/session";
import { desserts } from "../desserts";
import { data, Form, Link } from "react-router";
import { EmptyCart } from "../components/Icon";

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

  return { cartProducts };
}

export async function action({ request }) {
  let session = await getSession(request.headers.get("Cookie"));

  let formData = await request.formData();
  let id = formData.get("id");
  let action = formData.get("_action");

  let cartItems = session.get("cartItems") || [];

  switch (action) {
    case "alter-quantity": {
      let quantity = formData.get("quantity");
      console.log({ quantity });

      if (Number(quantity) <= 0) {
        return;
      }

      // Get the element from cartItems that matches the id

      let matchedItem = cartItems.find(
        (item) => Number(item.id) === Number(id)
      );
      // Update the element's quantity
      // Set the new value in the session

      matchedItem.quantity = Number(quantity);

      let matchedItemIndex = cartItems.findIndex(
        (item) => Number(item.id) === Number(id)
      );

      cartItems.splice(matchedItemIndex, 1, matchedItem);

      session.set("cartItems", cartItems);

      return data(
        { ok: true },
        {
          headers: {
            "Set-Cookie": await commitSession(session),
          },
        }
      );
    }
    case "delete": {
      //   Get the index of the item from cartItems that matches the id
      let index = cartItems.findIndex((item) => Number(item.id) === Number(id));

      //   Delete the item that matches the index
      cartItems.splice(index, 1);
      session.set("cartItems", cartItems);
      break;
    }
  }

  return data(
    { ok: true },
    {
      headers: {
        "Set-Cookie": await commitSession(session),
      },
    }
  );
}

export default function Cart({ loaderData }) {
  let { cartProducts } = loaderData;
  return (
    <main className="px-6 max-w-5xl mx-auto mt-36">
      <div className="flex gap-4 items-center">
        <h1 className="text-4xl font-bold">Cart</h1>
        <span className="text-2xl">({cartProducts.length})</span>
      </div>
      {cartProducts.length === 0 ? (
        <div className="flex flex-col items-center gap-8 mt-8">
          <div className="w-60">
            <EmptyCart />
          </div>
          <p>Cart is empty</p>
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-700 active:scale-[.97] transition ease-in-out duration-300 flex items-center gap-2 max-w-fit"
          >
            <ArrowLeft />
            Continue shopping
          </Link>
        </div>
      ) : (
        <ul className="space-y-4 mt-8">
          {cartProducts.map((item) => (
            <li key={item.id}>
              <CartItem
                name={item.name}
                imageSrc={item.image.thumbnail}
                quantity={item.quantity}
                id={item.id}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function CartItem({ name, imageSrc, quantity, id }) {
  return (
    <div className="flex gap-4 items-center justify-between border border-gray-500 p-4 rounded-lg lg:max-w-2xl">
      <div className="flex gap-4 items-cente">
        <div className="order-1">
          <h2>{name}</h2>
          <div className="mt-4">
            <Form method="post" className="flex gap-2 items-center">
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="_action" value="alter-quantity" />
              <button
                name="quantity"
                value={Number(quantity) - 1}
                className="bg-gray-600 hover:bg-gray-800 active:scale-[.97] transition ease-in-out duration-300 px-6 py-2"
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                name="quantity"
                value={Number(quantity) + 1}
                className="bg-gray-600 hover:bg-gray-800 active:scale-[.97] transition ease-in-out duration-300  px-6 py-2"
              >
                +
              </button>
            </Form>
          </div>
        </div>
        <div>
          <img src={imageSrc} alt={`Image of ${name}`} className="rounded-md" />
        </div>
      </div>

      <Form method="post">
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="_action" value="delete" />
        <button type="submit" className="order-2">
          <X className="text-red-500 hover:text-red-700 active:scale-[.97] transition ease-in-out duration-300" />
        </button>
      </Form>
    </div>
  );
}
