import css from "./Skeleton.module.css";

type SkeletonProps = {
  className?: string;
  label?: string;
};

export function Skeleton({ className = "", label = "Loading" }: SkeletonProps) {
  return (
    <span
      className={`${css.skeleton} ${className}`.trim()}
      role="status"
      aria-label={label}
    />
  );
}
