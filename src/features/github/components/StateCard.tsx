export const StateCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      key={label}
      className="bg-white border border-gray-200 rounded-lg p-4 text-center items-center flex flex-col justify-center gap-1"
    >
      {icon && <div className="mb-1">{icon}</div>}
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  );
};
