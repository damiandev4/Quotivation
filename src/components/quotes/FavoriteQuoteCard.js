import React from "react";
//This new component will return a list item with a class of quote-card which contains a span with a class of “close-quote” that contains an “x”, as well as an h3 element and a paragraph.
const FavoriteQuoteCard = ({ quote, removeFromFavorites, listPosition }) => {

  return (
    <li className="quote-card" data-list-position={listPosition}>
      <span className="close-quote" onClick={() => removeFromFavorites(quote.id)}>X</span>
      <h3>{quote.text}</h3>
      <p>{quote.author}</p>
    </li>
  );
};

export default FavoriteQuoteCard;