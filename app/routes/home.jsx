import { data, Form } from "react-router";
import { desserts } from "../desserts";
import { commitSession, getSession } from "../.server/session";

export function meta() {
  return [
    { title: "Desserts" },
    { name: "description", content: "Shop for desserts" },
  ];
}

export async function loader({ request }) {
  // console.log({ desserts });
  // let session = await getSession(request.headers.get("Cookie"));
  // let cartItems = session.get("cartItems") || [];
  // console.log({ cartItems });
  return { desserts };
}

// [{
//   id: 2,
//   quantity: 1
// },
// {
//   id: 4,
//   quantity: 1
// },
// ]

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
      <ul className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {desserts.map((item) => (
          <li key={item.id}>
            <Dessert
              name={item.name}
              category={item.category}
              price={item.price}
              imageSrc={item.image.mobile}
              id={item.id}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}

function Dessert({ name, category, price, imageSrc, id }) {
  return (
    <article className="flex flex-col gap-12">
      <div className="order-1">
        <div className="flex flex-col">
          <h2 className="order-1 font-semibold text-lg">{name}</h2>
          <p className="text-gray-300">{category}</p>
        </div>
        <p className="text-orange-400">${price}</p>
      </div>
      <div className="relative">
        <img src={imageSrc} alt={`Image of ${name}`} />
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
