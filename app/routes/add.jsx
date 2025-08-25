import { Form, redirect, useNavigation } from "react-router";
import { FormSpacer } from "../components/FormSpacer";
import { Input } from "../components/Input";
import { validatePrice, validateText } from "../.server/validation";
import { createDessert } from "../models/desserts";
import {
  commitSession,
  getSession,
  setSuccessMessage,
} from "../.server/session";

export async function action({ request }) {
  let session = await getSession(request.headers.get("Cookie"));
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

  //   Save it to the db

  await createDessert(name, price, category, imageSrc);

  setSuccessMessage(session, "Added successfully!");

  return redirect("/", {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}

export default function AddProduct({ actionData }) {
  let navigation = useNavigation();
  let isSubmitting = navigation.state === "submitting";
  return (
    <main className="px-6 max-w-2xl mx-auto mt-36">
      <h1 className="text-4xl font-bold">Add product</h1>
      <Form method="post" className="space-y-4 mt-8">
        <FormSpacer>
          <label htmlFor="name">Name</label>
          <Input type="text" name="name" id="name" />
          {actionData?.fieldErrors.name ? (
            <span className="text-red-500">{actionData.fieldErrors.name}</span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="price">Price</label>
          <Input type="number" name="price" id="price" />
          {actionData?.fieldErrors.price ? (
            <span className="text-red-500">{actionData.fieldErrors.price}</span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="category">Category</label>
          <Input type="text" name="category" id="category" />
          {actionData?.fieldErrors.category ? (
            <span className="text-red-500">
              {actionData.fieldErrors.category}
            </span>
          ) : null}
        </FormSpacer>

        <FormSpacer>
          <label htmlFor="image-src">Image src</label>
          <Input type="text" name="image-src" id="image-src" />
          {actionData?.fieldErrors.imageSrc ? (
            <span className="text-red-500">
              {actionData.fieldErrors.imageSrc}
            </span>
          ) : null}
        </FormSpacer>

        <button className="bg-green-500 hover:bg-green-700 active:scale-[.97] transition ease-in-out duration-300 px-6 py-4 rounded-lg w-full">
          {isSubmitting ? "Adding..." : "Add product"}
        </button>
      </Form>
    </main>
  );
}
