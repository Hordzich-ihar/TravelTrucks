import type { BookingPayload, BookingResponse } from "@/types/booking";
import type { CamperDetails, CampersResponse, FiltersResponse, Review } from "@/types/camper";
import type { CampersQuery } from "@/types/filters";
import { apiRequest } from "./client";

export function buildCampersQuery(query: CampersQuery) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  return params.toString();
}

export function getCampers(query: CampersQuery) {
  const search = buildCampersQuery(query);

  return apiRequest<CampersResponse>(`/campers?${search}`);
}

export function getCamperById(camperId: string) {
  return apiRequest<CamperDetails>(`/campers/${camperId}`);
}

export function getCamperReviews(camperId: string) {
  return apiRequest<Review[]>(`/campers/${camperId}/reviews`);
}

export function getCamperFilters() {
  return apiRequest<FiltersResponse>("/campers/filters");
}

export function createBooking(camperId: string, payload: BookingPayload) {
  return apiRequest<BookingResponse>(`/campers/${camperId}/booking-requests`, {
    method: "POST",
    body: payload,
  });
}
