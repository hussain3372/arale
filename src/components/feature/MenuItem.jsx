export default function MenuItem({ title, items }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      {items.map((item, index) => (
        <div key={index} className="text-white text-sm">
          {item}
        </div>
      ))}
    </div>
  );
}