import css from "./PageLoader.module.css";

type PageLoaderProps = {
  label: string;
};

export function PageLoader({ label }: PageLoaderProps) {
  return (
    <div className={css.loader} role="status">
      <span aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
