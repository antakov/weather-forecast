import { useState } from 'react';
import '@/styles/globals.scss';
import SearchBar from '@/components/SearchBar/SearchBar';
import WeatherCard from '@/components/WeatherCard/WeatherCard';
import HistoryList from '@/components/HistoryList/HistoryList';
import Toast from '@/components/Toast/Toast';
import { useWeather } from '@/hooks/useWeather';
import { useHistory } from '@/hooks/useHistory';

export default function App() {
  const { data, loading, error, get } = useWeather();
  const history = useHistory(10);
  const [lastError, setLastError] = useState<string | null>(null);

  const onSearch = async (city: string) => {
    try {
      await get(city);
      history.add(city);
    } catch (e: unknown) {
      setLastError(e?.message ?? 'Unknown error');
    }
  };

  return (
    <div className="container">
      <h1>Weather Forecast</h1>
      <p style={{ color: 'var(--muted)' }}>
        Type a city to see current weather. History is saved locally.
      </p>
      <SearchBar onSearch={onSearch} disabled={loading} />
      {loading && <p>Loading…</p>}
      {error && <p style={{ color: '#ffb3b3' }}>{error}</p>}
      {data && <WeatherCard data={data} />}
      <HistoryList
        items={history.items}
        onPick={onSearch}
        onRemove={history.remove}
        onUndo={history.undo}
      />
      {lastError && <Toast text={lastError} />}
    </div>
  );
}
