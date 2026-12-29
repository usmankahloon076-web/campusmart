import Link from "next/link";
import { ListingGrid } from "@/components/listing-card";
import { buttonVariants } from "@/components/ui/button";
import { categories, listings } from "@/lib/mock-data";

export default function HomePage() {
  const featured = listings.slice(0, 4);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-14 text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight">Buy &amp; sell on campus</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm text-violet-100">
          Textbooks, calculators, furniture and more from students, for students.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/listings" className={buttonVariants({ variant: "secondary" })}>
            Browse listings
          </Link>
          <Link href="/listings/new" className={buttonVariants({ variant: "outline" }) + " bg-transparent text-white hover:bg-white/10"}>
            Sell an item
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium transition hover:bg-muted"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">Featured &amp; latest</h2>
        <ListingGrid listings={featured} />
      </section>
    </div>
  );
}
