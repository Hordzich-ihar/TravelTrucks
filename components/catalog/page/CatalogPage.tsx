"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button/Button";
import { PageLoader } from "@/components/ui/loader/PageLoader";
import { CamperCard } from "../card/CamperCard";
import { CamperFilters } from "../filters/CamperFilters";
import { getCampers } from "@/lib/api/campers";
import { CAMPERS_PAGE_SIZE } from "@/lib/api/config";
import { queryKeys } from "@/lib/api/queryKeys";
import type { CamperFilters as CamperFiltersValue } from "@/types/filters";
import css from "./CatalogPage.module.css";

export function CatalogPage() {
  const [filters, setFilters] = useState<CamperFiltersValue>({});

  const campersQuery = useInfiniteQuery({
    queryKey: queryKeys.campers(filters),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getCampers({
        ...filters,
        page: pageParam,
        perPage: CAMPERS_PAGE_SIZE,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  const campers = useMemo(
    () => campersQuery.data?.pages.flatMap((page) => page.campers) ?? [],
    [campersQuery.data],
  );

  return (
    <section className={css.catalog}>
      <div className={css.layout}>
        <CamperFilters onApply={setFilters} />
        <div className={css.results} aria-live="polite">
          {campersQuery.isLoading ? <PageLoader label="Loading campers..." /> : null}
          {campersQuery.isError ? (
            <p className={css.state}>Unable to load campers. Try again later.</p>
          ) : null}
          {!campersQuery.isLoading && !campersQuery.isError && campers.length === 0 ? (
            <p className={css.state}>No campers found for these filters.</p>
          ) : null}
          {campers.map((camper) => (
            <CamperCard key={camper.id} camper={camper} />
          ))}
          {campersQuery.hasNextPage ? (
            <Button
              variant="secondary"
              type="button"
              disabled={campersQuery.isFetchingNextPage}
              onClick={() => campersQuery.fetchNextPage()}
            >
              {campersQuery.isFetchingNextPage ? "Loading..." : "Load more"}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
