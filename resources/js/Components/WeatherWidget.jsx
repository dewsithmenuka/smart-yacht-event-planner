import { useEffect, useState } from 'react';
import { CloudRain, Droplets, Sun, Wind, Zap } from 'lucide-react';

const ICONS = { sunny: Sun, rainy: CloudRain, stormy: Zap, unknown: Sun };

export default function WeatherWidget({ marinaId }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!marinaId) return;
    fetch(route('marinas.weather', marinaId))
      .then((r) => r.json())
      .then(setWeather)
      .catch(() => {});
  }, [marinaId]);

  if (!weather) return null;

  const Icon = ICONS[weather.icon] ?? Sun;

  return (
    <div className="flex items-center gap-4 rounded-xl2 bg-white dark:bg-navy-800 p-4 shadow-sm">
      <Icon size={28} className="text-amber-500" />
      <div className="flex-1">
        <p className="text-sm font-semibold text-navy-900 dark:text-lavender-50">
          {weather.temperature_c != null ? `${Math.round(weather.temperature_c)}°C` : '—'} at the marina
        </p>
        <div className="mt-1 flex gap-4 text-xs text-navy-900/50 dark:text-lavender-50/50">
          <span className="flex items-center gap-1"><Wind size={12} /> {weather.wind_speed_kph ?? '—'} kph</span>
          <span className="flex items-center gap-1"><Droplets size={12} /> {weather.humidity_pct ?? '—'}% humidity</span>
          <span>{weather.rain_chance_pct ?? 0}% rain chance</span>
        </div>
      </div>
    </div>
  );
}
