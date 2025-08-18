import { client } from "../.server/mongo";

let db = client.db("desserts");
let collection = db.collection("desserts");

export async function getDesserts() {
  return collection.find().toArray();
}
