import { algoliasearch } from "algoliasearch";

const appId = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID;
const adminKey = process.env.NEXT_PUBLIC_ALGOLIA_ADMIN_KEY;
const indexName = process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME;

const client = algoliasearch(
  appId!,
  adminKey!
);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") || "";
  const limit = Number(searchParams.get("limit")) || 10;

const searchParams1 = {
    indexName: indexName ?? "",
    query,
    params: {
      hitsPerPage: limit,
    },
  };

  try {
     const data = await client.search([searchParams1]);

    return Response.json({ success: true, data: data.results[0] });
  } catch (error: any) {
    console.error("Algolia search failed:", error);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
