import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getListing } from "@/lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/listings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const listing = getListing(id);
  return {
    title: listing?.title ?? "Listing not found",
    description: listing?.description,
  };
}

async function ListingContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href={`/categories/${listing.category.slug}`} className="hover:text-foreground">
          {listing.category.name}
        </Link>
        <span>/</span>
        <span className="text-foreground">{listing.title}</span>
      </nav>

      <article className="grid gap-8 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-muted text-7xl" aria-hidden>
          📦
        </div>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Badge>{listing.category.name}</Badge>
            <Badge>{CONDITION_LABELS[listing.condition]}</Badge>
          </div>
          <h1 className="text-3xl font-bold">{listing.title}</h1>
          <p className="text-3xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
          <p className="text-muted-foreground">{listing.description}</p>
          <Link href="/listings" className="inline-block text-sm underline">
            Back to all listings
          </Link>
        </div>
      </article>
    </div>
  );
}

export default function ListingPage({ params }: PageProps<"/listings/[id]">) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading listing...</div>}>
      <ListingContent params={params} />
    </Suspense>
  );
}
