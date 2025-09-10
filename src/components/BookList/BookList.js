import React from "react";
import BookCard from "../BookCard/BookCard.js";

export default function BookList({ books = [], onFav }) {
  if (!books || books.length === 0) {
    return <p style={{color:"var(--muted)"}}>No results. Try a different search.</p>;
  }

  return (
    <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16}}>
      {books.map((b) => <BookCard key={b.key} book={b} onFav={onFav} />)}
    </div>
  );
}
