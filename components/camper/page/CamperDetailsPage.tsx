import { notFound } from "next/navigation";
import { FaStar } from "react-icons/fa";
import { FiMap } from "react-icons/fi";
import { BookingForm } from "../form/BookingForm";
import { CamperGallery } from "../gallery/CamperGallery";
import { ReviewsList } from "../reviews/ReviewsList";
import { VehicleDetails } from "../vehicle/VehicleDetails";
import { getCamperById, getCamperReviews } from "@/lib/api/campers";
import { formatPrice } from "@/lib/utils/format";
import css from "./CamperDetailsPage.module.css";

type CamperDetailsPageProps = {
  camperId: string;
};

export async function CamperDetailsPage({ camperId }: CamperDetailsPageProps) {
  const [camper, reviews] = await Promise.all([
    getCamperById(camperId).catch(() => null),
    getCamperReviews(camperId).catch(() => []),
  ]);

  if (!camper) {
    notFound();
  }

  return (
    <section className={css.page}>
      <div className={css.top}>
        <CamperGallery camper={camper} />
        <div className={css.infoColumn}>
          <div className={css.summary}>
            <h1>{camper.name}</h1>
            <p className={css.meta}>
              <span>
                <FaStar className={css.starIcon} aria-hidden="true" />
                {camper.rating}({camper.totalReviews} Reviews)
              </span>
              <span>
                <FiMap aria-hidden="true" />
                {camper.location}
              </span>
            </p>
            <strong>{formatPrice(camper.price)}</strong>
            <p>{camper.description}</p>
          </div>
          <VehicleDetails camper={camper} />
        </div>
      </div>
      <div className={css.bottom}>
        <ReviewsList reviews={reviews} />
        <BookingForm camperId={camper.id} />
      </div>
    </section>
  );
}
