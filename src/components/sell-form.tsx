"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ListingCard, ListingGrid, type ListingCardData } from "@/components/listing-card";
import { categories, type Condition } from "@/lib/mock-data";
import { CONDITION_LABELS } from "@/lib/utils";

export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(1000);
  const [condition, setCondition] = useState<Condition>("GOOD");
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [description, setDescription] = useState("");
  const [drafts, setDrafts] = useState<ListingCardData[]>([]);

  const selectedCategory = categories.find((c) => c.id === categoryId) ?? categories[0];

  const preview: ListingCardData = {
    id: "preview",
    title: title || "Your item title",
    price,
    condition,
    imageUrl: null,
    featured: false,
    category: selectedCategory,
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setDrafts((prev) => [{ ...preview, id: String(Date.now()) }, ...prev]);
    setTitle("");
    setDescription("");
  }

  return (
    <div className="space-y-10">
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g. Casio fx-991EX Calculator"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price (PKR)</Label>
              <Input
                id="price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Condition</Label>
            <select
              id="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value as Condition)}
              className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              {(Object.keys(CONDITION_LABELS) as Condition[]).map((key) => (
                <option key={key} value={key}>
                  {CONDITION_LABELS[key]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe condition, edition, or pickup details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full">
            Post Listing Draft
          </Button>
        </form>

        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Live Preview</p>
          <ListingCard listing={preview} />
        </div>
      </div>

      {drafts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">Your Session Drafts</h2>
          <ListingGrid listings={drafts} />
        </section>
      )}
    </div>
  );
}
