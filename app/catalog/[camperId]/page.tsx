import type { Metadata } from "next";
import { CamperDetailsPage } from "@/components/camper/page/CamperDetailsPage";
import { getCamperById } from "@/lib/api/campers";

type CamperPageProps = {
  params: Promise<{
    camperId: string;
  }>;
};

export async function generateMetadata({
  params,
}: CamperPageProps): Promise<Metadata> {
  const { camperId } = await params;
  const camper = await getCamperById(camperId).catch(() => null);

  return {
    title: camper?.name ?? "Camper details",
    description:
      camper?.description ?? "Camper details, gallery, reviews and booking form.",
  };
}

export default async function Page({ params }: CamperPageProps) {
  const { camperId } = await params;

  return <CamperDetailsPage camperId={camperId} />;
}
