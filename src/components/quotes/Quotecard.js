import React from "react";
import { Heart } from "react-feather";

function QuoteCard({ quote, addToFavorites, favoriteQuotes }) {
  const alreadyFavorite = favoriteQuotes.find((favorite) => favorite.id === quote.id); //create a variable called alreadyFavorite and set it to the result of using the find method to see if the quote is already in the favoriteQuotes array.
  
  const faveStyle = alreadyFavorite ? "#333" : "";  //faveStyle variable should be equal to the string “#333” if the quote is already a favorite, or to an empty string ("") if it is not
  
  return (
    <article className='quote-card'>
      <div>
       <p className="categories">
          {quote.categories.map(category => (
            <span className="category" key={category}>
              {category}
            </span>
          ))}
       </p>
       <h3>{quote.text}</h3> 
      </div>
      <footer>
       <p className='author'>{quote.author}</p>
       <p className='add-favorite>' onClick={() => addToFavorites(quote.id)}>
          <Heart style={{ fill: faveStyle}} /> 
       </p>
      </footer>
    </article>
  );
}

export default QuoteCard;