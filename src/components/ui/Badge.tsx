import clsx from "clsx";
export const Badge = ({
  t,
  className,
  style,
}: {
  t: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <span
      className={clsx("px-2 py-0.5 text-xs rounded-full", className)}
      style={style}
    >
      {t}
    </span>
  );
};
