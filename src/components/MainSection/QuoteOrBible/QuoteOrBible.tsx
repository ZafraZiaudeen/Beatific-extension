import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "@/api/store";
import { fetchQuote, fetchBibleVerse } from "@/actions/contentAction";

interface QuoteOrBibleProps {
  quoteOrBible?: string;
  user?: any;
  today?: string;
}

const QuoteOrBible: React.FC<QuoteOrBibleProps> = ({ quoteOrBible = "quote" }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { quote, bibleVerse, lastFetchDate } = useSelector((state: RootState) => state.content);

  useEffect(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    console.log("Quotes Debug: Mounting", {
      quoteOrBible,
      todayStr,
      quote,
      bibleVerse,
      lastFetchDate,
    });

    if (quoteOrBible === "quote") {
      if (!quote || lastFetchDate !== todayStr) {
        console.log("Quotes Debug: Fetching Quote for", todayStr);
        dispatch(fetchQuote(todayStr));
      }
    } else {
      if (!bibleVerse || lastFetchDate !== todayStr) {
        console.log("Quotes Debug: Fetching Bible Verse for", todayStr);
        dispatch(fetchBibleVerse(todayStr));
      }
    }
  }, [quoteOrBible, dispatch, lastFetchDate, quote, bibleVerse]);

  if (quoteOrBible === "quote" && quote) {
    const cleanText = quote.text?.replace(/^"|"$/g, "") || quote.text;
    const cleanAuthor = quote.author?.replace(/^"|"$/g, "") || quote.author;

    return (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 px-6 max-w-[90vw] md:max-w-[600px] lg:max-w-[700px] max-md:bottom-4 max-md:px-4">
        {" "}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 shadow-lg border border-white/20 max-md:bg-transparent max-md:backdrop-blur-none max-md:border-none max-md:shadow-none max-md:px-4 max-md:py-3">
          <blockquote className="text-center">
            <p
              className="text-white font-canela font-light text-lg md:text-xl leading-relaxed mb-3 max-md:text-base max-md:leading-snug max-md:mb-2"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
            >
              "{cleanText}"
            </p>
            <footer className="text-white/80 font-quicksand text-sm md:text-base font-medium max-md:text-xs">
              — {cleanAuthor}
            </footer>
          </blockquote>
        </div>
      </div>
    );
  }

  if (quoteOrBible === "bible" && bibleVerse) {
    const cleanText = bibleVerse.text?.replace(/^"|"$/g, "") || bibleVerse.text;

    return (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 px-6 max-w-[90vw] md:max-w-[600px] lg:max-w-[700px] max-md:bottom-4 max-md:px-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 shadow-lg border border-white/20 max-md:bg-transparent max-md:backdrop-blur-none max-md:border-none max-md:shadow-none max-md:px-4 max-md:py-3">
          <blockquote className="text-center">
            <p
              className="text-white font-canela font-light text-lg md:text-xl leading-relaxed mb-3 max-md:text-base max-md:leading-snug max-md:mb-2"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
            >
              "{cleanText}"
            </p>
            <footer className="text-white/80 font-quicksand text-sm md:text-base font-medium max-md:text-xs">
              — {bibleVerse.bibleBook} {bibleVerse.chapter}:{bibleVerse.verse}
            </footer>
          </blockquote>
        </div>
      </div>
    );
  }

  return null;
};

export default QuoteOrBible;
