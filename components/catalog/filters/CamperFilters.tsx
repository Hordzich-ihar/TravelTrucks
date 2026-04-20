import css from "./CamperFilters.module.css";
import { Button } from "@/components/ui/button/Button";
import { FiMap, FiX } from "react-icons/fi";
import type {
  CamperEngine,
  CamperForm,
  CamperTransmission,
} from "@/types/camper";
import type { CamperFilters as CamperFiltersValue } from "@/types/filters";

const formOptions: Array<{ value: CamperForm; label: string }> = [
  { value: "alcove", label: "Alcove" },
  { value: "panel_van", label: "Panel van" },
  { value: "integrated", label: "Integrated" },
  { value: "semi_integrated", label: "Semi integrated" },
];

const engineOptions: CamperEngine[] = ["diesel", "petrol", "hybrid", "electric"];
const transmissionOptions: CamperTransmission[] = ["automatic", "manual"];

type CamperFiltersProps = {
  onApply: (filters: CamperFiltersValue) => void;
};

export function CamperFilters({ onApply }: CamperFiltersProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nextFilters: CamperFiltersValue = {
      location: String(formData.get("location") ?? "").trim() || undefined,
      form: (formData.get("form") || undefined) as CamperForm | undefined,
      engine: (formData.get("engine") || undefined) as CamperEngine | undefined,
      transmission: (formData.get("transmission") || undefined) as
        | CamperTransmission
        | undefined,
    };

    onApply(nextFilters);
  }

  function handleReset(event: React.FormEvent<HTMLFormElement>) {
    event.currentTarget.reset();
    onApply({});
  }

  return (
    <form
      className={css.filters}
      aria-label="Camper filters"
      onSubmit={handleSubmit}
      onReset={handleReset}
    >
      <label className={css.field}>
        <span className={css.location}>Location</span>
        <span className={css.inputWrap}>
          <FiMap aria-hidden="true" />
          <input name="location" placeholder="City" type="text" />
        </span>
      </label>

      <h2 className={css.title}>Filters</h2>

      <div className={css.group}>
        <p>Camper form</p>
        {formOptions.map((option) => (
          <label key={option.value} className={css.option}>
            <input name="form" type="radio" value={option.value} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>

      <div className={css.group}>
        <p>Engine</p>
        {engineOptions.map((option) => (
          <label key={option} className={css.option}>
            <input name="engine" type="radio" value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>

      <div className={css.group}>
        <p>Transmission</p>
        {transmissionOptions.map((option) => (
          <label key={option} className={css.option}>
            <input name="transmission" type="radio" value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>

      <Button className={css.searchButton} fullWidth type="submit">
        Search
      </Button>
      <Button fullWidth variant="secondary" type="reset">
        <FiX aria-hidden="true" />
        Clear filters
      </Button>
    </form>
  );
}
