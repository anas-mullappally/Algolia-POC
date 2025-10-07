"use client";

import { liteClient as algoliasearch } from "algoliasearch/lite";
import { InstantSearch, SearchBox, Hits } from "react-instantsearch";
import MovieHit from "@/app/components/MovieHit"

const appId = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID;
const searchKey = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY;
const indexName = "algolia_movie_sample_dataset";

if (!appId || !searchKey || !indexName) {
  throw new Error("Algolia environment variables are not defined.");
}

const searchClient = algoliasearch(appId, searchKey);

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6 text-center">Movies Search</h1>

      <InstantSearch searchClient={searchClient} indexName={indexName}>
        <SearchBox  placeholder="Search Movies ..." />
        <div className="mt-6 grid gap-4">
          <Hits hitComponent={MovieHit} />
        </div>
      </InstantSearch>
    </main>
  );
}
