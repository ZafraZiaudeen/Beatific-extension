import React from "react";

interface QuoteOrBibleProps {
  quoteOrBible: string;
  user: any;
  today?: string;
}

const QuoteOrBible: React.FC<QuoteOrBibleProps> = () => {
  return (
    <div className="text-center">
      {/* Quote or Bible component to be implemented */}
    </div>
  );
};

export default QuoteOrBible;