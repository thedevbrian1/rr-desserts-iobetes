import { data, Form, Link } from "react-router";
import { commitSession, getSession } from "../.server/session";
import { EmptyCart } from "../components/Icon";
import { getDesserts } from "../models/desserts";

export function meta() {
  return [
    { title: "Desserts" },
    { name: "description", content: "Shop for desserts" },
  ];
}

export async function loader() {
  let results = await getDesserts();
  let desserts = results.map((item) => {
    return {
      ...item,
      _id: item._id.toString(),
    };
  });

  return { desserts };
}

export async function action({ request }) {
  // Retrieve session and form data
  let session = await getSession(request.headers.get("Cookie"));
  let formData = await request.formData();
  let id = formData.get("id");
  console.log({ id });

  // Construct the cart item object
  let cartItem = {
    id,
    quantity: 1,
  };

  // Add the item to the cart items array if it is not present
  let cartItems = session.get("cartItems") || [];
  let matchedItem = cartItems.find((item) => item.id === id);

  if (matchedItem) {
    return;
  } else {
    cartItems.push(cartItem);
  }

  // Add the cart items array to the session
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

export default function Home({ loaderData }) {
  let { desserts } = loaderData;
  return (
    <main className="px-6 max-w-5xl mx-auto mt-36">
      <h1 className="text-4xl font-bold">Desserts</h1>
      {desserts.length === 0 ? (
        <div className="flex flex-col items-center gap-8 mt-8">
          <div className="w-60">
            <EmptyCart />
          </div>
          <p>No items</p>
          {/* <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-700 active:scale-[.97] transition ease-in-out duration-300 flex items-center gap-2 max-w-fit"
          >
            <ArrowLeft />
            Continue shopping
          </Link> */}
        </div>
      ) : (
        <ul className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {desserts.map((item) => (
            <li key={item._id}>
              <Dessert
                name={item.name}
                category={item.category}
                price={item.price}
                imageSrc={item.imageSrc}
                id={item._id}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function Dessert({ name, category, price, imageSrc, id }) {
  return (
    <article className="flex flex-col gap-12">
      <div className="order-1">
        <div className="flex flex-col">
          <Link to={`/desserts/${id}`}>
            <h2 className="order-1 font-semibold text-lg hover:underline">
              {name}
            </h2>
          </Link>
          <p className="text-gray-300">{category}</p>
        </div>
        <p className="text-orange-400">${price}</p>
      </div>
      <div className="relative">
        <img
          src={imageSrc}
          alt={`Image of ${name}`}
          className="h-72 w-full object-cover"
        />
        <Form method="post">
          <input type="hidden" name="id" value={id} />
          <button className="bg-orange-500 hover:bg-orange-700 active:scale-[.97] transition ease-in-out px-6 py-3 rounded-xl absolute -bottom-6 left-1/2 -translate-x-1/2">
            + Add to cart
          </button>
        </Form>
      </div>
    </article>
  );
}
