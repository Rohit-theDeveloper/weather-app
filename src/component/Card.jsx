import React from "react";
import { IoIosSearch } from "react-icons/io";
import { FaTemperatureLow } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { GiWhirlwind } from "react-icons/gi";
import { useContext } from "react";
import { WeatherContext } from "../weatherContext.jsx";

export default function Card() {
  const { data, city, setCity, getWeatherData, handelKeyPress, getForeCast } =
    useContext(WeatherContext);

  return (
    <>
      <div className="mt-5">
        <h1 className="font-bold lg:text-5xl shadow-md font-mono sm:text-2xl md:text-3xl bg-blak/40">
          {" "}
          Find Weather of City
        </h1>
      </div>
      <div className=" z-10 inset-0 flex items-center justify-center mt-4 ">
        {/* card container*/}
        <div className="w-11/12 max-w-xl text-white p-5 rounded-lg border-2 border-gray-500  bg-black/50 backdrop-blur-md  flex flex-col">
          {/*Search box */}

          <div className="border-2 rounded-3xl px-2 py-1 border-gray-400 bg-black/50 opacity-0.6   ">
            <div className="flex flex-row items-center">
              <input
                type="text"
                value={city}
                placeholder="Enter City "
                className="bg-transparent text-white outline-none border-none "
                onChange={(e) => {
                  setCity(e.target.value);
                  console.log(e.target.value);
                }}
                onKeyDown={handelKeyPress}
              />
              <IoIosSearch
                className="font-bold text-white text-5xl cursor-pointer"
                onClick={() => {
                  getWeatherData(city), getForeCast(city);
                }}
              />
            </div>
          </div>

          {/* Weather Info */}

          {/* for city Name   */}
          <div className=" mt-5 flex items-center mx-auto">
            <span className="text-2xl font-bold">
              {data ? (
                data.name
              ) : (
                <p className="text-red-500">City Not Found</p>
              )}
            </span>
          </div>

          <div className="flex flex-row mt-10 justify-between p-1 ">
            <div className="flex flex-col items-center bg-black/40 rounded-2xl p-4 shadow-md">
              {/* for temperature   */}
              <FaTemperatureLow className="text-5xl font-bold text-white " />
              <p className="text-2xl font-bold mt-2">
                {data ? data.main.temp : "--"}°C
              </p>
              <p className="text-sm mt-1 ml-1">Temp</p>
            </div>

            {/* for Humidity   */}

            <div className="flex flex-col items-center bg-black/40 rounded-2xl p-4 shadow-md">
              <WiHumidity className="text-5xl font-bold text-white  " />
              <p className="text-2xl font-bold mt-2">
                {data ? data.main.humidity : "--"}%
              </p>
              <p className="text-sm mt-1 ml-1">Humi</p>
            </div>

            {/* for wind   */}

            {/* <div className="">
              <GiWhirlwind className="text-5xl font-bold text-white  " />
              <span className="text-2xl font-bold mt-3">
                {data ? (data.wind.speed * 3.6).toFixed(1) : "--"}km/h{" "}
              </span>
              <span className="text-sm mt-2 ml-1">Wind</span>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
