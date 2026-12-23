import React from "react";
import QuoteCard from "./Quotecard";
import CategoryForm from "./CategoryForm";

const Quotes = ({ filteredQuotes, categories, category, handleCategoryChange, addToFavorites }) => {
//Create a function called Quotes and have it return a section with a class of “all-quotes”. Inside the section, create a div with a class of “quotes” and a class of “wrapper”.
    return (
        <section className='all-quotes'>
            <div className='quotes wrapper'>
                <div className= 'category-header'>
                    <h2 className= 'category-header'>Pick your favorite quotes below</h2>
                    <p>Browse through your collection of quotes</p> 
                    <CategoryForm categories={categories} category={category} handleCategoryChange={handleCategoryChange} />
                </div>
                {filteredQuotes.map((quote) => (
                <QuoteCard key={quote.id} quote={quote} addToFavorites={addToFavorites} />
                ))}
            </div>
        </section>
    );
}

export default Quotes;