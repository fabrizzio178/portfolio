export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="bg-raised px-2.5 py-1 text-[0.9375rem] leading-snug text-soft">
          {item}
        </li>
      ))}
    </ul>
  );
}
