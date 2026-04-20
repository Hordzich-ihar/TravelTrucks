import type { CamperEngine, CamperForm, CamperTransmission } from "./camper";

export type CamperFilters = {
  location?: string;
  form?: CamperForm;
  engine?: CamperEngine;
  transmission?: CamperTransmission;
};

export type CampersQuery = CamperFilters & {
  page: number;
  perPage: number;
};
