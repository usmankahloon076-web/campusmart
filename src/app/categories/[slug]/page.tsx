import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingGrid } from "@/components/listing-card";
import { categories, listings } from "@/lib/mock-data";

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  return { title: category?.name ?? "Category not found" };
}

async function CategoryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const filtered = listings.filter((l) => l.category.slug === slug);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{category.name}</h1>
      <ListingGrid listings={filtered} />
    </div>
  );
}

export default function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading category...</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
