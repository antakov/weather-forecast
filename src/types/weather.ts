export type WeatherResponse = {
  name: string;
  weather: { description: string }[];
  main: { temp: number; temp_min: number; temp_max: number };
  wind: { speed: number };
};

export type WeatherModel = {
  city: string;
  tempC: number;
  desc: string;
  minC: number;
  maxC: number;
  wind: number; // m/s
};
