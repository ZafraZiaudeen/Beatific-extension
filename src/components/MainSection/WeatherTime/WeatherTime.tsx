import { useState, useEffect } from "react";
import axios from "axios";
import moment from "moment";
import { useAppSelector } from "@/api/hooks";

import clearDay from "@/assets/images/weatherIcons/01d.svg";
import clearNight from "@/assets/images/weatherIcons/01n.svg";
import fewCloudsDay from "@/assets/images/weatherIcons/02d.svg";
import fewCloudsNight from "@/assets/images/weatherIcons/02n.svg";
import scatteredCloudsDay from "@/assets/images/weatherIcons/03d.svg";
import brokenCloudsDay from "@/assets/images/weatherIcons/brokenClouds.svg";
import showerRainDay from "@/assets/images/weatherIcons/09d.svg";
import rainDay from "@/assets/images/weatherIcons/10d.svg";
import rainNight from "@/assets/images/weatherIcons/10n.svg";
import thunderstormDay from "@/assets/images/weatherIcons/11d.svg";
import snowDay from "@/assets/images/weatherIcons/13d.svg";
import mistDay from "@/assets/images/weatherIcons/50d.svg";

interface WeatherIcon {
  icon: string;
  title: string;
}

const WeatherTime: React.FC = () => {
  const displayWeather = useAppSelector((state) => state.settings.displayWeather);
  const displayTime = useAppSelector((state) => state.settings.displayTime);
  const twentyFourHours = useAppSelector((state) => state.settings.twentyFourHours);

  const [date, setDate] = useState(new Date());
  const [location, setLocation] = useState("");
  const [temperature, setTemperature] = useState("");
  const [icon, setIcon] = useState("");
  const [currDate, setCurrDate] = useState(() => moment().format("YYYY-MM-DD"));

  const weatherIcons: Record<string, WeatherIcon> = {
    "01d": { icon: clearDay, title: "Clear sky" },
    "01n": { icon: clearNight, title: "Clear sky" },
    "02d": { icon: fewCloudsDay, title: "Few clouds" },
    "02n": { icon: fewCloudsNight, title: "Few clouds" },
    "03d": { icon: scatteredCloudsDay, title: "Scattered clouds" },
    "03n": { icon: scatteredCloudsDay, title: "Scattered clouds" },
    "04d": { icon: brokenCloudsDay, title: "Broken clouds" },
    "04n": { icon: brokenCloudsDay, title: "Broken clouds" },
    "09d": { icon: showerRainDay, title: "Shower rain" },
    "09n": { icon: showerRainDay, title: "Shower rain" },
    "10d": { icon: rainDay, title: "Rain" },
    "10n": { icon: rainNight, title: "Rain" },
    "11d": { icon: thunderstormDay, title: "Thunderstorm" },
    "11n": { icon: thunderstormDay, title: "Thunderstorm" },
    "13d": { icon: snowDay, title: "Snow" },
    "13n": { icon: snowDay, title: "Snow" },
    "50d": { icon: mistDay, title: "Mist" },
    "50n": { icon: mistDay, title: "Mist" },
  };

  const openWeatherAPIKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const fetchWeather = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          axios
            .get(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&localityLanguage=en`
            )
            .then((res) => {
              setLocation(res.data.locality);
            })
            .catch((err) => {
              console.error(err);
            });

          axios
            .get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&appid=${openWeatherAPIKey}&units=metric`
            )
            .then((res) => {
              setTemperature(res.data.main.temp);
              setIcon(res.data.weather[0].icon);
            })
            .catch((err) => {
              console.error(err);
            });
        },
        (err) => {
          console.error("Geolocation error: " + err);
        }
      );
    } else {
      alert("Please allow location");
    }
  };

  useEffect(() => {
    fetchWeather();

    const timer = setInterval(() => {
      const _today = moment();
      const _formatted = _today.format("YYYY-MM-DD");
      if (_formatted !== currDate) {
        setCurrDate(_formatted);
      }
      setDate(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [currDate]);

  return (
    <div className="absolute right-[15px] top-[20px] z-[9] flex justify-end md:flex-row flex-col-reverse md:items-center items-end md:gap-0 gap-1 max-md:top-[10px]">
      {displayTime && (
        <div
          className="md:h-[80px] max-md:h-[45px] md:leading-[80px] max-md:leading-[45px] md:text-[100px] max-md:text-[45px] font-quicksand tracking-[0px] text-white font-normal flex items-baseline md:gap-[10px] max-md:gap-[6px]"
          style={{ textShadow: "0 4px 36px rgba(53, 54, 54, 0.68)" }}
        >
          <div className="font-thin">
            {
              date
                .toLocaleString("en-US", {
                  hour: "numeric",
                  minute: "numeric",
                  hourCycle: twentyFourHours ? "h12" : "h23",
                })
                .split(" ")[0]
            }
          </div>
          <div className="text-[14px] tracking-[5px]">
            {date
              .toLocaleString("en-US", {
                hour: "numeric",
                minute: "numeric",
                hour12: twentyFourHours,
              })
              .split(" ")[1]
              ? date
                  .toLocaleString("en-US", {
                    hour: "numeric",
                    minute: "numeric",
                    hour12: twentyFourHours,
                  })
                  .split(" ")[1]
              : ""}
          </div>
        </div>
      )}
      {displayTime && displayWeather && (
        <div className="md:block hidden w-[1px] h-[80px] bg-white mx-[26.5px] opacity-40">
          &nbsp;
        </div>
      )}
      {displayWeather && (
        <div
          className="h-[80px] min-h-[80px] text-white md:h-[80px] md:min-h-[80px] max-md:h-auto max-md:min-h-0"
          style={{ textShadow: "0 4px 36px rgba(53, 54, 54, 0.68)" }}
        >
          <div className="m-0 flex gap-[19px] md:gap-[19px] max-md:gap-[8px] max-md:items-center">
            {icon !== "" ? (
              <img
                className="animate-scale-up-center max-md:w-[30px] max-md:h-[30px]"
                style={{ width: "40px", height: "40px", objectFit: "contain" }}
                src={weatherIcons?.[icon]?.icon || weatherIcons["01d"]?.icon}
                alt="Weather icon"
              />
            ) : (
              <p></p>
            )}
            {temperature && (
              <p className="text-[32px] md:text-[32px] max-md:text-[20px] tracking-[0] flex animate-scale-up-center">
                {temperature} <span>&deg;</span>
              </p>
            )}
          </div>
          {location && (
            <p className="animate-scale-up-center uppercase tracking-[2.4px] text-[12px] md:text-[12px] max-md:text-[9px] pt-[25px] md:pt-[25px] max-md:pt-[4px]">
              {location}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default WeatherTime;
