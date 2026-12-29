import type { Metadata } from "next";
import { SellForm } from "@/components/sell-form";

export const metadata: Metadata = { title: "Sell an item" };

export default function NewListingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">List an item for sale</h1>
      <SellForm />
    </div>
  );
}
