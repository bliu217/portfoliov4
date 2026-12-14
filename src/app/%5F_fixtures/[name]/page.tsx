import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fixtures } from "@/fixtures/registry";

/**
 * Test-only component fixtures page: `/__fixtures/<name>` renders that
 * component's `<Name>.fixtures.tsx` (DESIGN.md Component rules §4).
 * The folder is `%5F_fixtures` because Next.js treats `_folders` as private.
 * It 404s unless the server was started with ENABLE_FIXTURES=1.
 */
export default async function FixturesPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  // Read the flag per request, at `next start` time, not at build time.
  await connection();
  if (process.env.ENABLE_FIXTURES !== "1") notFound();

  const { name } = await params;
  const load = Object.hasOwn(fixtures, name) ? fixtures[name] : undefined;
  if (!load) notFound();
  const { default: Fixtures } = await load();

  return (
    <main className="flex flex-col gap-6 p-8">
      <h1 className="sr-only">{name} fixtures</h1>
      <Fixtures />
    </main>
  );
}
