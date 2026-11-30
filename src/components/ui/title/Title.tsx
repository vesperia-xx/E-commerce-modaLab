import clsx from "clsx";

interface Props {
  title: string;
  subtitle?: string;
  className?: string;
}

export const Title = ({ title, subtitle, className }: Props) => {
  return (
    <div className={clsx("mb-10 pt-10", className)}>
      {subtitle && <p className="eyebrow mb-4">{subtitle}</p>}

      <h1 className="font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
    </div>
  );
};
