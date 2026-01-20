import React, { useRef, useEffect } from "react";
import calendar from "../../../../assets/images/calendar.svg";
import closeCalendar from "../../../../assets/images/closeCalendar.svg";

interface DatePickerUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  dateState: { day: number; month: string; year: number };
  setDateState: React.Dispatch<React.SetStateAction<{ day: number; month: string; year: number }>>;
  displayMonthsOrYears: string;
  setDisplayMonthsOrYears: (value: string) => void;
  daysInMonths: Record<string, number>;
  currentDay: number;
  setCurrentDay: ((day: number) => void);
  currentMonth: string;
  setCurrentMonth: ((month: string) => void);
  currentYear: number;
  setCurrentYear: ((year: number) => void);
  monthNames: readonly string[];
  years: readonly number[];
  setIsToday?: (value: boolean) => void;
  plannerCover: boolean;
  mobileVisible?: boolean;
}

export default function DatePickerUI({
  selectedTheme,
  dateState,
  setDateState,
  displayMonthsOrYears,
  setDisplayMonthsOrYears,
  daysInMonths,
  currentDay,
  setCurrentDay,
  currentMonth,
  setCurrentMonth,
  currentYear,
  setCurrentYear,
  monthNames,
  years,
  setIsToday,
  plannerCover,
  mobileVisible = false,
}: DatePickerUIProps) {
  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];
  const thisYear = dateState.year;
  const thisMonth = dateState.month;
  const daysScrollRef = useRef<HTMLDivElement>(null);

  const getWeekDay2 = (newDay: number) => {
    const thisDate = new Date(`${newDay}-${thisMonth}-${thisYear}`);
    return { index: thisDate.getDay(), text: daysOfWeek[thisDate.getDay()] };
  };

  const today = new Date();

  const checkIfToday = (day: number, month: string, year: number) => {
    const isToday =
      day === today.getDate() &&
      month === monthNames[today.getMonth()] &&
      year === today.getFullYear();
    setIsToday?.(isToday);
  };

  const handleDayClick = (day: number) => {
    setDateState({ ...dateState, day });
    checkIfToday(day, currentMonth, currentYear);
    setCurrentDay(day);
  };

  const handleMonthClick = (month: string) => {
    setDateState({ ...dateState, month });
    checkIfToday(currentDay, month, currentYear);
    setCurrentMonth(month);
  };

  const handleYearClick = (year: number) => {
    setDateState({ ...dateState, year });
    setDisplayMonthsOrYears("months");
    checkIfToday(currentDay, currentMonth, year);
    setCurrentYear(year);
  };

  useEffect(() => {
    if (daysScrollRef.current) {
      document.querySelector(`#date${dateState.day}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }
  }, [daysScrollRef, dateState.day]);

  return (
    <div
      className={`
        border-l-[0.5px] border-l-[#ffefef] w-[133px] min-w-[7.063rem]
        flex flex-col items-center gap-[15px]
        pt-[14px] pb-[14px] absolute bottom-1/2 translate-y-1/2
        overflow-y-scroll bg-[#fdf8f8]
        transition-all duration-300 ease-in-out
        border-r border-t border-b border-[#fde3e4]
        planner-scrollbar-hide right-[3.89rem]
        rounded-tr-[19px] rounded-br-[19px]
        max-md:!right-0 max-md:fixed max-md:z-[1000] max-md:!h-screen max-md:scrollbar-hide
        max-md:!overflow-hidden max-md:!overscroll-contain
        ${mobileVisible ? 'max-md:!flex' : 'max-md:!hidden'}
      `}
      style={{
        background: selectedTheme.datePickerBg,
        borderLeftColor: selectedTheme.dateBorder,
        zIndex: 100,
        height: plannerCover ? "calc(100% - 54px)" : "calc(100% - 8px)",
      }}
      id="datePickerSidebar"
    >
      <button
        className="max-h-[55px] w-[5vh] h-[5vh] max-w-[55px] border border-[#ffcece] rounded-full self-end mr-[9px] flex justify-center items-center relative hover:shadow-[0px_3px_2px_#ffb1b1] hover:border-[#ffb1b1] focus:border-[0.5px] focus:border-[#ffb1b1] focus:shadow-[0px_3px_2px_#ffb7b7] focus:mb-[5px] active:border-[0.5px] active:border-[#ffb1b1] active:shadow-[0px_3px_2px_#ffb7b7] active:mb-[5px]"
        onClick={() => {
          const current =
            displayMonthsOrYears === "months" ? "years" : "months";
          setDisplayMonthsOrYears(current);
        }}
      >
        <img
          src={displayMonthsOrYears === "months" ? calendar : closeCalendar}
          alt="icon of calendar"
          className="w-[50%] h-[70%] "
        />
      </button>

      <div className="flex justify-end pr-[9px] items-start h-full w-full group overflow-hidden max-md:flex-1 max-md:min-h-0">
        <div
          className="flex flex-col items-center justify-between text-black ml-[15px] mr-[15px] overflow-y-auto overflow-x-hidden h-full min-w-[45px] gap-y-[2.8px] planner-scrollbar-hide overscroll-contain"
          ref={daysScrollRef}
        >
          {Array.from(Array(daysInMonths[dateState.month] || 31).keys()).map(
            (day, idx) => {
              const dayNum = day + 1;
              const isCurrentDay = dayNum === parseInt(String(currentDay));
              return (
                <div
                  className={`
                    w-[45px] flex justify-between items-center
                    transition-opacity duration-200 ease-in-out
                    ${isCurrentDay ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                  `}
                  key={idx}
                >
                  <span
                    className={`
                      text-[8px] text-[#dc60a8]
                      ${getWeekDay2(dayNum).index === 0 ? '' : 'opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100'}
                    `}
                  >
                    {getWeekDay2(dayNum).text}
                  </span>
                  <button
                    id={`date${idx}`}
                    key={idx}
                    onClick={() => handleDayClick(dayNum)}
                    className="w-[18px] h-[23px] text-[10px] text-[#dc60a8] rounded-[90px] p-[2px] transition-all duration-300 ease-in-out font-quicksand hover:shadow-[0px_2px_4px_#ffbfbf] hover:border-[0.5px] hover:border-[#ffd3d3]"
                    style={{
                      border: isCurrentDay
                        ? "0.5px solid #FFEFEF"
                        : `0.5px solid ${selectedTheme.dateBorder}`,
                      backgroundColor: isCurrentDay
                        ? "#000000"
                        : selectedTheme.dateBg,
                      color: isCurrentDay ? "white" : "#dc60a8",
                    }}
                  >
                    {dayNum}
                  </button>
                </div>
              );
            }
          )}
        </div>

        <div className="flex flex-col items-center justify-between gap-[10px] w-[5vh] max-w-[55px] h-full">
          {displayMonthsOrYears === "months" ? (
            <div
              className="flex flex-col items-center justify-between bg-white/60 rounded-full border border-[#ffefef] -mb-[0.9em] text-black w-[4.8vh] max-w-[50px] h-full min-w-[35px] transition-all duration-300 ease-in-out group-hover:bg-white"
              style={{
                background: selectedTheme.dateBg,
                border: `0.5px solid ${selectedTheme.dateBorder}`,
              }}
            >
              {monthNames.map((month, idx) => {
                const isCurrentMonth = month === currentMonth;
                return (
                  <button
                    onClick={() => handleMonthClick(month)}
                    className={`
                      flex items-center justify-center w-[4vh] max-w-[45px] h-[6.65vh]
                      mb-[3.5px] rounded-[90px] text-[#d94f9f] text-[10px]
                      font-['Varela_Round'] transition-all duration-300 ease-in-out
                      ${isCurrentMonth ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'}
                      hover:shadow-[0px_3px_2px_#ffb1b1] hover:border-[#ffb1b1]
                    `}
                    style={{
                      border: isCurrentMonth ? "1px solid #FFEFEF" : "",
                      backgroundColor: isCurrentMonth
                        ? "#000000"
                        : selectedTheme.dateBg,
                      color: isCurrentMonth ? "white" : "#dc60a8",
                    }}
                    key={idx}
                  >
                    {month.toUpperCase()}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className="flex flex-col items-center justify-between bg-white/60 rounded-full border border-[#ffefef] -mb-[0.9em] text-black w-[50px] max-w-[55px] h-full min-w-[50px] transition-all duration-300 ease-in-out group-hover:bg-white"
              style={{
                background: selectedTheme.dateBg,
                border: `0.5px solid ${selectedTheme.dateBorder}`,
              }}
            >
              {years.map((year, idx) => {
                const isCurrentYear = year === currentYear;
                return (
                  <button
                    key={idx}
                    onClick={() => handleYearClick(year)}
                    className={`
                     flex items-center justify-center w-[4vh] max-w-[50px] h-[7vh]
                      mb-[3.5px] rounded-[90px] text-[#d94f9f] text-[12px]
                      font-quicksand transition-all duration-300 ease-in-out
                      ${isCurrentYear ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'}
                      hover:shadow-[0px_3px_2px_#ffb1b1] hover:border-[#ffb1b1]
                    `}
                    style={{
                      border: isCurrentYear ? "1px solid #FFEFEF" : "",
                      backgroundColor: isCurrentYear
                        ? "#000000"
                        : selectedTheme.dateBg,
                      color: isCurrentYear ? "white" : "#dc60a8",
                    }}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
