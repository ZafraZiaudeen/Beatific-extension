import React, { useRef, useEffect } from "react";
import calendar from "../../../../assets/images/calendar.svg";
import closeCalendar from "../../../../assets/images/closeCalendar.svg";
import localStyles from "./DatePicker.module.css";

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
  setIsToday: (value: boolean) => void;
  plannerCover: boolean;
}

export default function DatePickerUI({
  styles: externalStyles,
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
}: DatePickerUIProps) {
  const styles = { ...externalStyles, ...localStyles };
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
    setIsToday(isToday);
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
      className={`${styles.datePicker} ${styles.datePickerHidden}`}
      style={{
        background: selectedTheme.datePickerBg,
        borderLeftColor: selectedTheme.dateBorder,
        zIndex: 100,
        height: plannerCover ? "calc(100% - 54px)" : "calc(100% - 8px)",
      }}
      id="datePickerSidebar"
    >
      <button
        className={styles.calendarIcon}
        onClick={() => {
          const current =
            displayMonthsOrYears === "months" ? "years" : "months";
          setDisplayMonthsOrYears(current);
        }}
      >
        <img
          src={displayMonthsOrYears === "months" ? calendar : closeCalendar}
          alt="icon of calendar"
        />
      </button>
      <div className={styles.selectors}>
        <div className={styles.days} ref={daysScrollRef}>
          {Array.from(Array(daysInMonths[dateState.month] || 31).keys()).map(
            (day, idx) => {
              const dayNum = day + 1;
              return (
                <div
                  className={
                    dayNum === parseInt(String(currentDay))
                      ? `${styles.dayBtnContainer} ${styles.currentDay}`
                      : styles.dayBtnContainer
                  }
                  key={idx}
                >
                  <span
                    className={
                      getWeekDay2(dayNum).index === 0
                        ? `${styles.weekDay}`
                        : `${styles.weekDay} ${styles.showOnHover}`
                    }
                  >
                    {getWeekDay2(dayNum).text}
                  </span>
                  <button
                    id={`date${idx}`}
                    key={idx}
                    onClick={() => handleDayClick(dayNum)}
                    style={{
                      fontFamily: "Quicksand",
                      border:
                        dayNum === parseInt(String(currentDay))
                          ? "0.5px solid #FFEFEF"
                          : `0.5px solid ${selectedTheme.dateBorder}`,
                      backgroundColor:
                        dayNum === parseInt(String(currentDay))
                          ? "#000000"
                          : selectedTheme.dateBg,
                      color:
                        dayNum === parseInt(String(currentDay)) ? "white" : "#dc60a8",
                    }}
                    className={styles.day}
                  >
                    {dayNum}
                  </button>
                </div>
              );
            }
          )}
        </div>
        <div className={styles.monthsOrYears}>
          {displayMonthsOrYears === "months" ? (
            <div
              className={styles.period}
              style={{
                background: selectedTheme.dateBg,
                border: `0.5px solid ${selectedTheme.dateBorder}`,
              }}
            >
              {monthNames.map((month, idx) => {
                return (
                  <button
                    onClick={() => handleMonthClick(month)}
                    style={{
                      fontFamily: "Varela Round",
                      border: month === currentMonth ? "1px solid #FFEFEF" : "",
                      backgroundColor:
                        month === currentMonth
                          ? "#000000"
                          : selectedTheme.dateBg,
                      color: month === currentMonth ? "white" : "#dc60a8",
                    }}
                    key={idx}
                    className={
                      month === currentMonth ? styles.currentMonth : ""
                    }
                  >
                    {month.toUpperCase()}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className={styles.period}
              style={{
                background: selectedTheme.dateBg,
                border: `0.5px solid ${selectedTheme.dateBorder}`,
              }}
            >
              {years.map((year, idx) => {
                return (
                  <button
                    key={idx}
                    onClick={() => handleYearClick(year)}
                    style={{
                      fontFamily: "Quicksand",
                      border: year === currentYear ? "1px solid #FFEFEF" : "",
                      backgroundColor:
                        year === currentYear ? "#000000" : selectedTheme.dateBg,
                      color: year === currentYear ? "white" : "#dc60a8",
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
