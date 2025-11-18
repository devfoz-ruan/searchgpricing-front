type CardProps = {
    title: string,
    value: React.ReactNode
}
export function Card ({ title, value }: CardProps) {
  return (
    <div className="bg-white border-l-4 border-yellow-400 p-6 shadow rounded">
      <h3 className="text-gray-600 text-sm uppercase font-semibold">{title}</h3>
      <p className="text-3xl font-bold text-darkblue">{value}</p>
    </div>
  );
};

