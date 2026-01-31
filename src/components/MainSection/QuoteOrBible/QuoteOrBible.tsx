import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "@/api/store";
import { fetchQuote, fetchBibleVerse } from "@/actions/contentAction";

interface QuoteOrBibleProps {
  quoteOrBible?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user?: any;
  today?: string;
}

const QuoteOrBible: React.FC<QuoteOrBibleProps> = ({ quoteOrBible = "quote" }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { quote, bibleVerse, lastFetchDate } = useSelector((state: RootState) => state.content);
  const [fadedOut, setFadedOut] = useState(false);

  useEffect(() => {
    const todayStr = new Date().toISOString().split("T")[0];

    if (quoteOrBible === "quote") {
      if (!quote || lastFetchDate !== todayStr) {
        dispatch(fetchQuote(todayStr));
      }
    } else {
      if (!bibleVerse || lastFetchDate !== todayStr) {
        dispatch(fetchBibleVerse(todayStr));
      }
    }
  }, [quoteOrBible, dispatch, lastFetchDate, quote, bibleVerse]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const whenMouseMoves = () => {
      setFadedOut(false);
      clearTimeout(timer);
      timer = setTimeout(() => setFadedOut(true), 10000);
    };
    whenMouseMoves();
    window.addEventListener("mousemove", whenMouseMoves);
    window.addEventListener("keydown", whenMouseMoves);

    return () => {
      window.removeEventListener("mousemove", whenMouseMoves);
      window.removeEventListener("keydown", whenMouseMoves);
      clearTimeout(timer);
    };
  }, []);

  if (quoteOrBible === "quote" && quote) {
    const cleanText = quote.text?.replace(/^"|"$/g, "") || quote.text;

    return (
      <div
        className="absolute bottom-[15px] left-0 right-0 mx-auto w-screen flex justify-center transition-opacity duration-[3000ms]"
        style={fadedOut ? { opacity: 0.04 } : { opacity: 1 }}
      >
        <p
          className="text-white text-center max-w-[70%]"
          style={{
            fontSize: "20px",
            letterSpacing: "0px",
            textShadow: "0 4px 36px rgb(53 54 54 / 68%)",
          }}
        >
          {`"${cleanText}"`}
        </p>
      </div>
    );
  }

  if (quoteOrBible === "bible" && bibleVerse) {
    const cleanText = bibleVerse.text?.replace(/^"|"$/g, "") || bibleVerse.text;

    return (
      <div
        className="absolute bottom-[15px] left-0 right-0 mx-auto w-screen flex justify-center transition-opacity duration-[3000ms]"
        style={fadedOut ? { opacity: 0.04 } : { opacity: 1 }}
      >
        <p
          className="text-white text-center max-w-[70%]"
          style={{
            fontSize: "20px",
            letterSpacing: "0px",
            textShadow: "0 4px 36px rgb(53 54 54 / 68%)",
          }}
        >
          {`"${cleanText}"`}
        </p>
      </div>
    );
  }

  return null;
};

export default QuoteOrBible;
