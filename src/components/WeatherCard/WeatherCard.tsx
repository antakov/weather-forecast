import s from './WeatherCard.module.scss';
import type { WeatherModel } from '@/types/weather';

interface Props {
  data: WeatherModel;
}

export default function WeatherCard({ data }: Props) {
  return (
    <div className={`card ${s.card}`}>
      <header className={s.header}>
        <h2>{data.city}</h2>
        <div className={s.temp}>{Math.round(data.tempC)}°C</div>
      </header>
      <div className={s.meta}>
        <div className={s.desc}>{data.desc}</div>
        <div className={s.row}>
          <span>Min</span>
          <b>{Math.round(data.minC)}°C</b>
          <span>Max</span>
          <b>{Math.round(data.maxC)}°C</b>
          <span>Wind</span>
          <b>{data.wind.toFixed(1)} m/s</b>
        </div>
      </div>
    </div>
  );
}
