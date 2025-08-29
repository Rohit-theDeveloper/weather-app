import { createContext, useState, useEffect } from "react";

export const WeatherContext = createContext();

export function WeatherProvider({ children }) {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");
  const [foreCast , setForeCast] = useState("");
  const apiKey = "bc951e6d0ad2a8d0edce0d958e1e0540";

  async function getWeatherData(query = "") {
    try {
      let url = "";
      if (query) {
        // fetch by city name
        url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      } else {
        // fetch by user's coordinates
        if (!navigator.geolocation) {
          throw new Error("Geolocation not supported");
        }
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      }
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      // console.log(json);
      setData(json);
      setCity(json.name);
      // console.log(json.main.temp);
    } catch (err) {
      console.log(err);
      setData(null);
    }
  }

  const handelKeyPress = (e) => {
    if (e.key === "Enter") {
      getWeatherData(city);
      getForeCast(city);
    }
  };
  
  async function getForeCast (query = ""){
    try {
      let url = "";
      if (query) {
        url = `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${apiKey}&units=metric`;
      } else {
        const position = await new Promise((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject)
        );
        const { latitude, longitude } = position.coords;
        url = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
      }

      const res = await fetch(url);
      const json = await res.json();
      // console.log(json);
      // console.log(json.list[0].weather[0].main)
      // console.log(json.list[0].weather[0].description)
      // console.log(json.list[0].weather[0].icon)
      // console.log(json.list[0].dt_txt)

      setForeCast(json);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // console.log("Component mounted");
    getWeatherData();
    getForeCast();
  }, []);

  return (
    <WeatherContext.Provider
      value={{ data, city, setCity, getWeatherData, handelKeyPress, foreCast, getForeCast }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
