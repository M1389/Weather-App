import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import { units } from "../../Context/context";
import { IoSettingsOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";

export default function Navbar() {
  let [isOpenUnit, setIsOpenUnit] = useState(false);
  let [unitsVal, setUnit] = useState();
  let [windSpeed, setWindSpeed] = useState();
  let [precipation, setPrecipation] = useState();

  return (
    <>
      <section className="flex flex-row justify-between items-center px-[5%] py-8">
        <div>
          <img src="/Icons/app-icons/logo.svg" alt="Logo" />
        </div>
        <div>
          <div
            onClick={() => setIsOpenUnit(!isOpenUnit)}
            className="relative flex items-center  text-md sans bg-gray-500 gap-2 cursor-pointer hover:bg-gray-600  rounded-md px-3 py-2 text-white font-medium text-[16px]"
          >
            <IoSettingsOutline />
            units
            <HiChevronDown />
            <div
              className={` ${isOpenUnit ? "absolute top-0 right-0" : "hidden"} w-45 bg-gray-700 rounded-md px-2 py-3 mt-12 flex flex-col gap-2 z-10`}
            >
              <button className="bg-transparent rounded-sm px-1 py-2 hover:bg-gray-600 text-sm font-bold text-gray-100">
                Switch to Imprial
              </button>
              {units.map((unit, index) => (
                <div key={index}>
                  <div className="w-full h-px bg-gray-400 mb-1" />
                  <p className="text-sm text-gray-300 px-1 font-light">
                    {unit.header}
                  </p>
                  {unit.header === "Tempreture" ? (
                    <>
                      <button onClick={() => setUnit(unit?.details?.info01)} className='flex flex-row items-center justify-between bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info01} <FaCheck className={unitsVal === 'Celcius (C)' ? 'block' : 'hidden'} /> </button>
                      <button onClick={() => setUnit(unit?.details?.info02)} className='flex flex-row items-center justify-between bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info02} <FaCheck className={unitsVal === 'Fahrenheit (F)' ? 'block' : 'hidden'} /> </button>
                    </>
                  ) : unit.header === "Wind Speed" ? (
                    <>
                      <button onClick={() => setWindSpeed(unit?.details?.info01)} className='bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info01}</button>
                      <button onClick={() => setWindSpeed(unit?.details?.info02)} className='bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info02}</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => setPrecipation(unit?.details?.info01)} className='bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info01}</button>
                      <button onClick={() => setPrecipation(unit?.details?.info02)} className='bg-transparent px-3 py-1 hover:bg-gray-500 text-[15px] w-full text-left rounded-sm text-gray-300'>{unit.details.info02}</button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
