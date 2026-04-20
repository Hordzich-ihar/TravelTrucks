import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/page/CatalogPage";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse camper vans and filter by location, form, engine and transmission.",
};

export default function Page() {
  return <CatalogPage />;
}
