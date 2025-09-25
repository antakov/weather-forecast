import { useEffect, useState } from 'react';
import s from './SearchBar.module.scss';

interface Props {
  onSearch(city: string): void;
  disabled?: boolean;
}

export default function SearchBar({ onSearch, disabled }: Props) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      console.log('e.key ', e.key);
      if (e.key === 'Enter' && value.trim()) onSearch(value.trim());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [value, onSearch]);

  return (
    <form
      className={s.form}
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onSearch(value.trim());
      }}
    >
      <input
        className={s.input}
        placeholder="Enter city (e.g., London)"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        disabled={Boolean(disabled)}
        aria-label="City"
      />
      <button className={s.button} disabled={disabled || !value.trim()} type="submit">
        Search
      </button>
    </form>
  );
}
