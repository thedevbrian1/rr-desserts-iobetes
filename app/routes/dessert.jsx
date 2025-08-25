import { Link } from "react-router";
import { getDessertById } from "../models/desserts";

export async function loader({ params }) {
  let { id } = params;
  let dessert = await getDessertById(id);
  console.log({ dessert });

  return { dessert };
}

export default function Dessert({ loaderData }) {
  let { dessert } = loaderData;
  return (
    <main className="px-6 max-w-4xl mx-auto mt-36">
      <div className="flex justify-between">
        <Link
          to="/"
          className="border border-orange-500 p-4 rounded-lg active:scale-[.97] transition ease-in-out duration-300"
        >
          Back to desserts
        </Link>
        <Link
          to={`edit`}
          className="bg-orange-500 hover:bg-orange-700 active:scale-[.97] transition ease-in-out duration-300 px-8 py-4 rounded-xl"
        >
          Edit
        </Link>
      </div>
      <h1 className="text-4xl font-bold mt-4">{dessert.name}</h1>
      <p>{dessert.category}</p>
      <p className="text-orange-500">{dessert.price}</p>
      <img
        src={dessert.imageSrc}
        alt={`Image of ${dessert.name}`}
        className="max-w-xl mt-8"
      />
    </main>
  );
}
