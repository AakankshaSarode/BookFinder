import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import BookList from "./components/BookList/BookList";
import Favorites from "./components/Favorites/favorites";
import { coverUrl } from "./lib/openLibrary";
import "./App.css";

function App(){
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bf_favs_v1") || "[]"); } catch { return []; }
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(()=> {
    localStorage.setItem("bf_favs_v1", JSON.stringify(favorites));
  }, [favorites]);

  const searchBooks = async (q, type="title") => {
    setStatus("");
    setBooks([]);
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set(type, q);
      params.set("limit", "30");
      const url = `https://openlibrary.org/search.json?${params.toString()}`;
      const res = await fetch(url);
      const data = await res.json();
      const docs = Array.isArray(data.docs) ? data.docs : [];
      if (docs.length === 0) setStatus("No results.");
      setBooks(docs.slice(0, 30));
    } catch (e) {
      console.error(e);
      setStatus("Failed to fetch.");
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = (book) => {
    if (favorites.find(f => f.book.key === book.key)) {
      setStatus("Already saved.");
      return;
    }
    setFavorites(prev => [{book}, ...prev]);
    setStatus("Saved to My Library.");
    setTimeout(()=>setStatus(""), 1500);
  };

  return (
    <div className="container">
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:12}}>
        <div>
          <h1 style={{margin:0}}>📚 Book Finder</h1>
          <div style={{color:"var(--muted)"}}>Search books and save favorites. Small LLM integration for recommendations.</div>
        </div>
      </header>

      <main style={{marginTop:14}}>
        <SearchBar onSearch={searchBooks} />
        {status && <div style={{color:"var(--muted)", marginBottom:8}}>{status}</div>}
        {loading ? <p style={{color:"var(--muted)"}}>Loading…</p> : <BookList books={books} onFav={addFavorite} />}
        <Favorites favorites={favorites} setFavorites={setFavorites} />
      </main>
    </div>
  );
}

export default App;
