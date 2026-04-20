import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton/Skeleton";
import { Button } from "@/components/ui/button/Button";
import { BsCarFront } from "react-icons/bs";
import { FiMap } from "react-icons/fi";
import {
  FaStar,
} from "react-icons/fa";
import { LuFuel, LuNetwork } from "react-icons/lu";
import type { CamperListItem } from "@/types/camper";
import { formatPrice } from "@/lib/utils/format";
import {
  formatEngineLabel,
  formatFormLabel,
  formatTransmissionLabel,
} from "@/lib/utils/labels";
import css from "./CamperCard.module.css";

type CamperCardProps = {
  camper: CamperListItem;
};

export function CamperCard({ camper }: CamperCardProps) {
  return (
    <article className={css.card}>
      {camper.coverImage ? (
        <Image
          className={css.image}
          src={camper.coverImage}
          alt={camper.name}
          width={219}
          height={240}
        />
      ) : (
        <Skeleton className={css.imageFallback} label="Loading camper image" />
      )}
      <div className={css.content}>
        <div className={css.heading}>
          <h2>{camper.name}</h2>
          <strong>{formatPrice(camper.price)}</strong>
        </div>
        <p className={css.meta}>
          <span>
            <FaStar className={css.starIcon} aria-hidden="true" />
            {camper.rating} ({camper.totalReviews} reviews)
          </span>
          <span>
            <FiMap aria-hidden="true" />
            {camper.location}
          </span>
        </p>
        <p className={css.description}>{camper.description}</p>
        <ul className={css.badges}>
          <li>
            <LuFuel aria-hidden="true" />
            {formatEngineLabel(camper.engine)}
          </li>
          <li>
            <LuNetwork aria-hidden="true" />
            {formatTransmissionLabel(camper.transmission)}
          </li>
          <li>
            <BsCarFront aria-hidden="true" />
            {formatFormLabel(camper.form)}
          </li>
        </ul>
        <Button
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noreferrer"
        >
          Show more
        </Button>
      </div>
    </article>
  );
}
