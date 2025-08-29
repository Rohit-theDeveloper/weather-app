import React, { useContext } from "react";
import Background from "./component/Background";
import Card from "./component/Card";
import { WeatherProvider } from "./weatherContext";
import Forecastdaily from "./component/Forecastdaily";
import Forecasthourly from "./component/Forecasthourly";

export default function App() {
  return (
    <>
      <WeatherProvider>
          <Background />
          {/*content wrapper */}
          <div className="relative min-h-screen w-full flex flex-col items-center justify-start text-white">
          <Card />
          <Forecastdaily />
          <Forecasthourly />
          </div>
          
        
      </WeatherProvider>
    </>
  );
}
