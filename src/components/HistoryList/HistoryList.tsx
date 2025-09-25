import s from './HistoryList.module.scss';
import type { HistoryItem } from '@/lib/storage';

interface Props {
  items: HistoryItem[];
  onPick(city: string): void;
  onRemove(id: string): void;
  onUndo(): void;
}

export default function HistoryList({ items, onPick, onRemove, onUndo }: Props) {
  if (!items.length) return null;
  return (
    <div className={`card ${s.wrap}`}>
      <div className={s.header}>
        <h3>History</h3>
        <button className={s.undo} onClick={onUndo} aria-label="Undo last removal">
          Undo
        </button>
      </div>
      <ul className={s.list}>
        {items.map((i) => (
          <li key={i.id} className={s.item}>
            <button className={s.city} onClick={() => onPick(i.city)}>
              {i.city}
            </button>
            <button
              className={s.remove}
              onClick={() => onRemove(i.id)}
              aria-label={`Remove ${i.city}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
