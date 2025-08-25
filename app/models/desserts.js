import { client, ObjectId } from "../.server/mongo";

let db = client.db("desserts");
let collection = db.collection("desserts");

export async function getDesserts() {
  return collection.find().toArray();
}

export async function getDessertById(id) {
  return collection.findOne({
    _id: ObjectId.createFromHexString(id),
  });
}

export async function createDessert(name, price, category, imageSrc) {
  return collection.insertOne({
    name,
    price,
    category,
    imageSrc,
  });
}

export async function updateDessert(id, name, price, category, imageSrc) {
  return collection.updateOne(
    {
      _id: ObjectId.createFromHexString(id),
    },
    {
      $set: {
        name,
        price,
        category,
        imageSrc,
      },
    }
  );
}

export async function deleteDessert(id) {
  return collection.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });
}
