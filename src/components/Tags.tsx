import type { LocalizedString } from '../i18n';
import { useTranslation } from '../i18n';

export function Tags({ items }: { items: (string | LocalizedString)[] }) {
  const { language } = useTranslation();

  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => {
        const label = typeof item === 'string' ? item : item[language];
        return (
          <li key={label} className="rounded-md bg-raised px-2.5 py-1 text-[0.9375rem] leading-snug text-soft">
            {label}
          </li>
        );
      })}
    </ul>
  );
}
