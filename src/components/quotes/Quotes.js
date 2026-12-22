import React from "react";
import QuoteCard from "./QuoteCard";

function Quotes = ({ quotes }) {
//Create a function called Quotes and have it return a section with a class of “all-quotes”. Inside the section, create a div with a class of “quotes” and a class of “wrapper”.
    return (
        <section className='all-quotes'>
            <div className='quotes wrapper'>
                {quotes.map((quote) => (
                <QuoteCard key = {quote.id} quote={quote} />
                ))}
            </div>
        </section>
    );
}

export defaul Quotes;