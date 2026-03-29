import clientPromise from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("propsure");

    await db.collection("properties").insertOne(body);

    return Response.json({ success: true });
  } catch (error: any) {
    console.error("POST ERROR:", error);
    return Response.json({
      success: false,
      error: error.message,
    });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("propsure");

    const data = await db.collection("properties").find({}).toArray();

    return Response.json(data);
  } catch (error: any) {
    console.error("GET ERROR:", error);
    return Response.json({
      success: false,
      error: error.message,
    });
  }
}