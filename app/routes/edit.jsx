import { Form, redirect, useNavigate, useNavigation } from "react-router";
import { FormSpacer } from "../components/FormSpacer";
import { Input } from "../components/Input";
import {
  deleteDessert,
  getDessertById,
  updateDessert,
} from "../models/desserts";
import { validatePrice, validateText } from "../.server/validation";
import {
  commitSession,
  getSession,
  setSuccessMessage,
} from "../.server/session";

export async function loader({ params }) {
  let { id } = params;
  let dessert = await getDessertById(id);

  return { dessert };
}

export async function action({ request, params }) {
  let { id } = params;

  let session = await getSession(request.headers.get("Cookie"));
  let formData = await request.formData();

  let action = formData.get("_action");

  switch (action) {
    case "edit": {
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

      setSuccessMessage(session, "Edited successfully!");

      return redirect(`/desserts/${id}`, {
        headers: {
          "Set-Cookie": await commitSession(session),
        },
      });
    }
    case "delete": {
      let result = await deleteDessert(id);
      return redirect("/");
    }
  }
  return null;
}

export default function EditProduct({ actionData, loaderData }) {
  let { dessert } = loaderData;
  let navigate = useNavigate();
  let navigation = useNavigation();
  let isSubmitting = navigation.state === "submitting";

  return (
    <main className="px-6 max-w-2xl mx-auto mt-36 py-8">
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

        <button
          name="_action"
          value="edit"
          className="bg-green-500 hover:bg-green-700 active:scale-[.97] transition ease-in-out duration-300 px-6 py-4 rounded-lg w-full"
        >
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </Form>

      <Form method="post" className="mt-16">
        <button
          name="_action"
          value="delete"
          className="bg-red-500 hover:bg-red-700 active:scale-[.97] transition ease-in-out duration-300 px-6 py-4 rounded-lg w-full"
        >
          Delete product
        </button>
      </Form>
    </main>
  );
}
