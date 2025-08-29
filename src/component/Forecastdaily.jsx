import React from "react";
import { useContext } from "react";
import { WeatherContext } from "../weatherContext";

import { FaCloudSunRain } from "react-icons/fa";

export default function Forecastdaily() {
  const { foreCast } = useContext(WeatherContext);
  console.log(foreCast.list);

  if (!foreCast || !foreCast.list) {
    return (
      <p className="text-2xl font-bold text-red-600"> City Not Found...</p>
    );
  }

  return (
    <>
      <div className="mt-5">
        <h1 className="font-bold lg:text-5xl shadow-md font-mono sm:text-2xl md:text-3xl bg-blak/40">
          {" "}
          5 Day ForeCast
        </h1>
      </div>
      {/*Create a list card to show data */}
      <div className="z-10  flex items-center justify-center mt-5 ">
        <div className="shadow-md w-11/12 max-w-7xl mb-2">
          <div className="h-auto">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-4 p-1 w-full">
              {foreCast.list
                .filter((item) => item.dt_txt.includes("12:00:00"))
                .map((items, index) => {
                  const date = new Date(items.dt_txt);
                  const options = { weekday: "long" }; // sirf day
                  const dayName = date.toLocaleDateString("en-US", options);
                  const dayMonth = date.toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                  });

                  return (
                    <div
                      key={index}
                      className="p-2 flex flex-col items-center justify-center text-white shadow rounded-lg bg-black/40 backdrop-blur-md min-h-[220px] text-center"
                    >
                      {/* Day Name*/}
                      <div className="font-bold text-xl mb-1">
                        <span>{dayName}</span>
                      </div>
                      {/* Icon */}
                      <div className="text-5xl mb-2">
                        <img
                          src={`https://openweathermap.org/img/wn/${items.weather[0].icon}@2x.png`}
                          alt={items.weather[0].description}
                          className="w-16 h-16"
                        />
                        {/*Tempreture */}
                      </div>
                      <div className="text-xl mb-2">
                        <p>{items.main.temp}°C</p>
                      </div>
                      {/* Month And Day*/}
                      <div className="text-xl mb-2">
                        <p>{dayMonth}</p>
                      </div>
                      {/* Humidity*/}
                      <div className="">
                        <p>Humi : {items.main.humidity} %</p>
                      </div>
                      {/*wind */}
                      <div className="">
                        <p>
                          Wind :
                          {items ? (items.wind.speed * 3.6).toFixed(1) : "--"}
                          km/h
                        </p>
                      </div>
                      {/*Rain */}
                      <div className="">
                        <p>
                          Rain :{" "}
                          {items.rain
                            ? (items.rain["3h"] || items.rain["1h"]) + " mm"
                            : "No Rain"}
                        </p>
                      </div>
                      {/* Description*/}
                      <div className="text-xl">
                        <p>{items.weather[0].description}</p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
