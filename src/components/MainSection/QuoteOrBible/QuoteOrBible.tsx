import React, { useState, useEffect } from "react";

interface QuoteOrBibleProps {
  quoteOrBible: string;
  user?: any;
  today?: string;
}

interface Quote {
  text: string;
  author: string;
}

interface BibleVerse {
  text: string;
  reference: string;
}

const quotes: Quote[] = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius"
  },
  {
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair"
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson"
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins"
  },
  {
    text: "Your time is limited, don't waste it living someone else's life.",
    author: "Steve Jobs"
  }
];

const bibleVerses: BibleVerse[] = [
  {
    text: "I can do all things through Christ who strengthens me.",
    reference: "Philippians 4:13"
  },
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    reference: "Jeremiah 29:11"
  },
  {
    text: "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5"
  },
  {
    text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    reference: "Joshua 1:9"
  },
  {
    text: "The Lord is my strength and my shield; my heart trusts in him, and he helps me.",
    reference: "Psalm 28:7"
  },
  {
    text: "Cast all your anxiety on him because he cares for you.",
    reference: "1 Peter 5:7"
  },
  {
    text: "And we know that in all things God works for the good of those who love him.",
    reference: "Romans 8:28"
  },
  {
    text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    reference: "Philippians 4:6"
  },
  {
    text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    reference: "Psalm 34:18"
  },
  {
    text: "He gives strength to the weary and increases the power of the weak.",
    reference: "Isaiah 40:29"
  }
];

const QuoteOrBible: React.FC<QuoteOrBibleProps> = ({ quoteOrBible }) => {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [currentVerse, setCurrentVerse] = useState<BibleVerse | null>(null);

  useEffect(() => {
    // Get a random quote or verse based on the day to keep it consistent for the day
    const today = new Date().toDateString();
    const seed = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    if (quoteOrBible === "quote") {
      const index = seed % quotes.length;
      setCurrentQuote(quotes[index]);
    } else {
      const index = seed % bibleVerses.length;
      setCurrentVerse(bibleVerses[index]);
    }
  }, [quoteOrBible]);

  if (quoteOrBible === "quote" && currentQuote) {
    return (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 px-6 max-w-[90vw] md:max-w-[600px] lg:max-w-[700px] max-md:bottom-4 max-md:px-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 shadow-lg border border-white/20 max-md:bg-transparent max-md:backdrop-blur-none max-md:border-none max-md:shadow-none max-md:px-4 max-md:py-3">
          <blockquote className="text-center">
            <p className="text-white font-canela font-light text-lg md:text-xl leading-relaxed mb-3 max-md:text-base max-md:leading-snug max-md:mb-2"
               style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              "{currentQuote.text}"
            </p>
            <footer className="text-white/80 font-quicksand text-sm md:text-base font-medium max-md:text-xs">
              — {currentQuote.author}
            </footer>
          </blockquote>
        </div>
      </div>
    );
  }

  if (quoteOrBible === "bible" && currentVerse) {
    return (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 px-6 max-w-[90vw] md:max-w-[600px] lg:max-w-[700px] max-md:bottom-4 max-md:px-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 shadow-lg border border-white/20 max-md:bg-transparent max-md:backdrop-blur-none max-md:border-none max-md:shadow-none max-md:px-4 max-md:py-3">
          <blockquote className="text-center">
            <p className="text-white font-canela font-light text-lg md:text-xl leading-relaxed mb-3 max-md:text-base max-md:leading-snug max-md:mb-2"
               style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              "{currentVerse.text}"
            </p>
            <footer className="text-white/80 font-quicksand text-sm md:text-base font-medium max-md:text-xs">
              — {currentVerse.reference}
            </footer>
          </blockquote>
        </div>
      </div>
    );
  }

  return null;
};

export default QuoteOrBible;