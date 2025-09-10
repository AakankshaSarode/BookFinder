import React, { useEffect, useState } from "react";
import { FaTrash, FaRobot } from "react-icons/fa";

export default function Favorites({ favorites, setFavorites }) {
  const [aiText, setAiText] = useState("");
  useEffect(() => {
    // keep persisted
    localStorage.setItem("bf_favs_v1", JSON.stringify(favorites || []));
  }, [favorites]);

  const remove = (key) => {
    setFavorites((prev) => prev.filter((f) => f.book.key !== key));
  };

  const requestAI = async () => {
    if (!favorites || favorites.length === 0) {
      alert("Add favorites first so AI can recommend.");
      return;
    }
    try {
      const titles = favorites.map(f => f.book.title);
      const resp = await fetch("/api/recommend", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ favorites: titles })
      });
      if (!resp.ok) {
        const txt = await resp.text();
        throw new Error(txt || "AI failed");
      }
      const data = await resp.json();
      setAiText(data.recommendations || "No recommendations returned.");
    } catch (e) {
      console.error(e);
      const fallback = "Try reading: The Elements of Style — concise writing; How to Win Friends and Influence People — soft skills; Sapiens — big-picture history.";
      setAiText(fallback);
    }
  };

  return (
    <section style={{marginTop:18}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h3>📌 My Library ({favorites.length})</h3>
        <button onClick={requestAI} style={{background:"#2563eb", color:"#fff", padding:"8px 10px", borderRadius:8, border:"none", display:"flex", gap:8, alignItems:"center"}}><FaRobot/> AI Recs</button>
      </div>

      {favorites.length === 0 ? <p style={{color:"var(--muted)"}}>No favorites yet.</p> : (
        <ul style={{listStyle:"none", padding:0, marginTop:10, display:"grid", gap:8}}>
          {favorites.map((f) => (
            <li key={f.book.key} style={{background:"var(--card)", padding:10, borderRadius:8, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div>
                <a href={`https://openlibrary.org${f.book.key}`} target="_blank" rel="noreferrer">{f.book.title}</a>
                <div style={{color:"var(--muted)", fontSize:13}}>{f.book.author_name?.[0] || "Unknown"}</div>
              </div>
              <button onClick={() => remove(f.book.key)} style={{background:"#f87171", color:"#fff", border:0, padding:8, borderRadius:8}}><FaTrash/></button>
            </li>
          ))}
        </ul>
      )}

      {aiText && (
        <div style={{marginTop:12, background:"var(--card)", padding:12, borderRadius:8}}>
          <h4>AI Recommendations</h4>
          <pre style={{whiteSpace:"pre-wrap", margin:0}}>{aiText}</pre>
        </div>
      )}
    </section>
  );
}
