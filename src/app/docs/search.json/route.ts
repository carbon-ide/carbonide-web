import { searchEntries } from "@/lib/docs-content";

/** Made at build time, and loaded when someone opens the search. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchEntries());
}
