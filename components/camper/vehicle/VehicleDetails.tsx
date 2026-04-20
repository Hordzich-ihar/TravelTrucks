import type { CamperAmenity, CamperDetails } from "@/types/camper";
import { BsCarFront } from "react-icons/bs";
import {
  FaBath,
  FaFire,
  FaSnowflake,
  FaTv,
  FaUtensils,
  FaWater,
} from "react-icons/fa";
import { LuFuel, LuNetwork } from "react-icons/lu";
import {
  TbFridge,
  TbMicrowave,
  TbRadio,
} from "react-icons/tb";
import {
  formatAmenityLabel,
  formatEngineLabel,
  formatFormLabel,
  formatTransmissionLabel,
} from "@/lib/utils/labels";
import { formatVehicleSpec } from "@/lib/utils/format";
import css from "./VehicleDetails.module.css";

type VehicleDetailsProps = {
  camper: CamperDetails;
};

function renderAmenityIcon(amenity: CamperAmenity) {
  switch (amenity) {
    case "ac":
      return <FaSnowflake aria-hidden="true" />;
    case "bathroom":
      return <FaBath aria-hidden="true" />;
    case "kitchen":
      return <FaUtensils aria-hidden="true" />;
    case "tv":
      return <FaTv aria-hidden="true" />;
    case "radio":
      return <TbRadio aria-hidden="true" />;
    case "refrigerator":
      return <TbFridge aria-hidden="true" />;
    case "microwave":
      return <TbMicrowave aria-hidden="true" />;
    case "gas":
      return <FaFire aria-hidden="true" />;
    case "water":
      return <FaWater aria-hidden="true" />;
  }
}

export function VehicleDetails({ camper }: VehicleDetailsProps) {
  const amenities = Array.isArray(camper.amenities)
    ? camper.amenities
    : [camper.amenities];

  return (
    <section className={css.details} aria-labelledby="vehicle-details">
      <h2 id="vehicle-details">Vehicle details</h2>
      <ul className={css.badges}>
        <li>
          <LuNetwork aria-hidden="true" />
          {formatTransmissionLabel(camper.transmission)}
        </li>
        {amenities.map((amenity) => {
          return (
            <li key={amenity}>
              {renderAmenityIcon(amenity)}
              {formatAmenityLabel(amenity)}
            </li>
          );
        })}
        <li>
          <LuFuel aria-hidden="true" />
          {formatEngineLabel(camper.engine)}
        </li>
        <li>
          <BsCarFront aria-hidden="true" />
          {formatFormLabel(camper.form)}
        </li>
      </ul>
      <dl className={css.specs}>
        <div>
          <dt>Form</dt>
          <dd>{formatFormLabel(camper.form)}</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>{formatVehicleSpec(camper.length)}</dd>
        </div>
        <div>
          <dt>Width</dt>
          <dd>{formatVehicleSpec(camper.width)}</dd>
        </div>
        <div>
          <dt>Height</dt>
          <dd>{formatVehicleSpec(camper.height)}</dd>
        </div>
        <div>
          <dt>Tank</dt>
          <dd>{formatVehicleSpec(camper.tank)}</dd>
        </div>
        <div>
          <dt>Consumption</dt>
          <dd>{formatVehicleSpec(camper.consumption)}</dd>
        </div>
      </dl>
    </section>
  );
}
