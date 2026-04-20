import type {
  CamperAmenity,
  CamperEngine,
  CamperForm,
  CamperTransmission,
} from "@/types/camper";

const formLabels: Record<CamperForm, string> = {
  alcove: "Alcove",
  panel_van: "Panel van",
  integrated: "Integrated",
  semi_integrated: "Semi integrated",
};

const amenityLabels: Record<CamperAmenity, string> = {
  ac: "AC",
  bathroom: "Bathroom",
  kitchen: "Kitchen",
  tv: "TV",
  radio: "Radio",
  refrigerator: "Refrigerator",
  microwave: "Microwave",
  gas: "Gas",
  water: "Water",
};

export function formatFormLabel(form: CamperForm) {
  return formLabels[form];
}

export function formatAmenityLabel(amenity: CamperAmenity) {
  return amenityLabels[amenity];
}

export function formatEngineLabel(engine: CamperEngine) {
  return engine[0].toUpperCase() + engine.slice(1);
}

export function formatTransmissionLabel(transmission: CamperTransmission) {
  return transmission[0].toUpperCase() + transmission.slice(1);
}
