import React from "react";
import QuoteCard from "./Quotecard";
import CategoryForm from "./CategoryForm";

const Quotes = ({ filteredQuotes, categories, category, handleCategoryChange, addToFavorites, favoriteQuotes }) => {

  return (
    <section className='all-quotes'>
      <div className='quotes wrapper'>
        <div className= 'category-header'>
          <h2 className= 'category-header'>Pick your favorite quotes below</h2>
          <p> You have {filteredQuotes.length} {category !== "All" && category} {filteredQuotes === 1 ? "quote" : "quotes!"}</p> 
          <CategoryForm categories={categories} category={category} handleCategoryChange={handleCategoryChange} />
        </div>
        {filteredQuotes.map((quote) => (
          <QuoteCard key={quote.id} quote={quote} addToFavorites={addToFavorites} favoriteQuotes={favoriteQuotes} />
        ))}
      </div>
    </section>
  );
}

export default Quotes;