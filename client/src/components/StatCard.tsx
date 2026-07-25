interface Props {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

const StatCard = ({
  title,
  value,
  icon,
  color,
}: Props) => {
  return (
    <div
      className={`rounded-2xl p-6 shadow-xl text-white ${color}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="opacity-80">{title}</p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className="text-5xl opacity-30">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;