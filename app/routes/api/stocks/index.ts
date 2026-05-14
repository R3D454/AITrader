import { db } from "../../../lib/db.server";

export async function loader() {
  const stocks = await db.stock.findMany({
    orderBy: { ticker: "asc" },
  });
  return Response.json(stocks);
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const ticker = formData.get("ticker")?.toString().toUpperCase();

  if (!ticker) {
    return Response.json({ error: "Ticker is required" }, { status: 400 });
  }

  const stock = await db.stock.create({
    data: { ticker },
  });
  return Response.json(stock);
}