import type { Metadata } from "next";
import { Hero } from "@/components/home/hero/Hero";

export const metadata: Metadata = {
  title: "Home",
  description: "TravelTrucks helps you find a camper van for your next trip.",
};

export default function HomePage() {
  return <Hero />;
}
