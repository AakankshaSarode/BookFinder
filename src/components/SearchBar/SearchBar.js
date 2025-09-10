import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./SearchBar.css"; // optional, or use inline styles

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("title");

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    onSearch(q.trim(), type);
  };

  return (
    <form onSubmit={submit} style={{display:"flex", gap:8, alignItems:"center", marginBottom:12}}>
      <input
        value={q}
        onChange={(e)=>setQ(e.target.value)}
        placeholder="Search books (title / author / subject)"
        style={{flex:1, padding:10, borderRadius:8, border:"1px solid #e5e7eb"}}
      />
      <select value={type} onChange={(e)=>setType(e.target.value)} style={{padding:10, borderRadius:8, border:"1px solid #e5e7eb"}}>
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="subject">Subject</option>
      </select>
      <button type="submit" style={{background:"var(--accent)", color:"#fff", padding:"10px 12px", borderRadius:8, border:"none", display:"flex", gap:8, alignItems:"center"}}>
        <FaSearch /> Search
      </button>
    </form>
  );
}
