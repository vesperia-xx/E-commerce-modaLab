import clsx from "clsx";

interface Props {
  title: string;
  subtitle?: string;
  className?: string;
}

export const Title = ({ title, subtitle, className }: Props) => {
  return (
    <div className={clsx("mb-10 pt-10", className)}>
      {subtitle && <p className="eyebrow mb-3">{subtitle}</p>}

      <h1 className="text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">
        {title}
      </h1>
    </div>
  );
};
