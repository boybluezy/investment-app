// app/api/investments/route.ts
import clientPromise from "@/lib/mongodb";
import { Investment } from "@/models/Investment";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("investmentDB");
    const investments = await db.collection("investments").find().toArray();
    return new Response(JSON.stringify(investments), { status: 200 });
  } catch (error) {
    return new Response("Error fetching investments", { status: 500 });
  }
}