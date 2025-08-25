import { Form, redirect, useNavigate } from "react-router";
import { FormSpacer } from "../components/FormSpacer";
import { Input } from "../components/Input";
import { getDessertById, updateDessert } from "../models/desserts";
import { validatePrice, validateText } from "../.server/validation";

export async function loader({ params }) {
  let { id } = params;
  let dessert = await getDessertById(id);

  return { dessert };
}

export async function action({ request, params }) {
  let { id } = params;

  let formData = await request.formData();

  let name = formData.get("name");
  let price = formData.get("price");
  let category = formData.get("category");
  let imageSrc = formData.get("image-src");

  // Validation

  let fieldErrors = {
    name: validateText(name),
    price: validatePrice(price),
    category: validateText(category),
    imageSrc: validateText(imageSrc),
  };

  if (Object.values(fieldErrors).some(Boolean)) {
    return { fieldErrors };
  }

  //   Edit product in db

  let result = await updateDessert(id, name, price, category, imageSrc);

  return redirect(`/desserts/${id}`);
}

export default function EditProduct({ actionData, loaderData }) {
  let { dessert } = loaderData;
  let navigate = useNavigate();
  return (
    <main className="px-6 max-w-2xl mx-auto mt-36">
      <button
        className="border border-orange-500 p-4 rounded-lg"
        onClick={() => navigate(-1)}
      >
        Back to dessert
      </button>
      <h1 className="text-4xl font-bold mt-8">Edit product</h1>
      <Form method="post" className="space-y-4 mt-8">
        <FormSpacer>
          <label htmlFor="name">Name</label>
          <Input
            type="text"
            name="name"
            id="name"
            defaultValue={dessert.name}
          />
          {actionData?.fieldErrors.name ? (
            <span className="text-red-500">{actionData.fieldErrors.name}</span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="price">Price</label>
          <Input
            type="number"
            name="price"
            id="price"
            defaultValue={dessert.price}
          />
          {actionData?.fieldErrors.price ? (
            <span className="text-red-500">{actionData.fieldErrors.price}</span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="category">Category</label>
          <Input
            type="text"
            name="category"
            id="category"
            defaultValue={dessert.category}
          />
          {actionData?.fieldErrors.category ? (
            <span className="text-red-500">
              {actionData.fieldErrors.category}
            </span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="image-src">Image src</label>
          <Input
            type="text"
            name="image-src"
            id="image-src"
            defaultValue={dessert.imageSrc}
          />
          {actionData?.fieldErrors.imageSrc ? (
            <span className="text-red-500">
              {actionData.fieldErrors.imageSrc}
            </span>
          ) : null}
        </FormSpacer>

        <button className="bg-green-500 hover:bg-green-700 active:scale-[.97] transition ease-in-out duration-300 px-6 py-4 rounded-lg w-full">
          Save
        </button>
      </Form>
    </main>
  );
}
