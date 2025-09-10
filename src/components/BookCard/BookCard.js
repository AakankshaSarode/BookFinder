import React, { useState } from "react";
import { FaStar, FaShareAlt, FaExternalLinkAlt, FaCopy, FaInfoCircle } from "react-icons/fa";
import { coverUrl, fetchWorkDetails } from "../../lib/openLibrary.js";
import Modal from "../Modal/Modal.js";

export default function BookCard({ book, onFav }) {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(null);

  const cover = coverUrl(book.cover_i);

  const addFav = () => {
    if (onFav) onFav(book);
  };

  const openDetails = async () => {
    setOpen(true);
    if (!details) {
      const d = await fetchWorkDetails(book.key);
      setDetails(d);
    }
  };

  const copyLink = async () => {
    const link = `https://openlibrary.org${book.key}`;
    try {
      await navigator.clipboard.writeText(link);
      alert("Link copied!");
    } catch {
      alert("Copy failed — please copy manually: " + link);
    }
  };

  const share = async () => {
    const link = `https://openlibrary.org${book.key}`;
    if (navigator.share) {
      try { await navigator.share({ title: book.title, text: book.author_name?.[0] || "", url: link }); }
      catch (e) { /* user cancelled */ }
    } else {
      copyLink();
    }
  };

  return (
    <>
      <div style={{background:"var(--card)", padding:12, borderRadius:10, boxShadow:"0 6px 18px rgba(16,24,40,0.06)"}}>
        <img src={cover} alt={book.title} style={{width:"100%", height:260, objectFit:"cover", borderRadius:8, marginBottom:8}} />
        <h4 style={{margin:"4px 0 6px", lineHeight:1.15}}>{book.title}</h4>
        <div style={{color:"var(--muted)", fontSize:13}}>{book.author_name ? book.author_name.join(", ") : "Unknown"}</div>
        <div style={{color:"var(--muted)", fontSize:12, marginTop:6}}>{book.first_publish_year || "Year N/A"}</div>

        <div style={{display:"flex", gap:8, marginTop:10, flexWrap:"wrap"}}>
          <button onClick={addFav} title="Add to favorites" style={iconBtnStyle}><FaStar /></button>
          <button onClick={openDetails} title="Details" style={iconBtnStyle}><FaInfoCircle /></button>
          <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer" title="Open on OpenLibrary" style={linkBtnStyle}><FaExternalLinkAlt /></a>
          <button onClick={copyLink} title="Copy link" style={iconBtnStyle}><FaCopy /></button>
          <button onClick={share} title="Share" style={iconBtnStyle}><FaShareAlt /></button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={{padding:12}}>
          <h3 style={{margin:0}}>{book.title}</h3>
          <p style={{color:"var(--muted)", marginTop:6}}>{book.author_name?.join(", ")}</p>
          <p style={{fontSize:13}}><strong>Year:</strong> {book.first_publish_year || "N/A"}</p>

          {details?.description ? (
            <div style={{marginTop:8}}>
              <strong>Description</strong>
              <p style={{marginTop:6}}>{typeof details.description === "string" ? details.description : details.description?.value}</p>
            </div>
          ) : (
            <p style={{color:"var(--muted)", marginTop:8}}>No description available.</p>
          )}

          <div style={{marginTop:10}}>
            <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer">Open on OpenLibrary ↗</a>
          </div>
        </div>
      </Modal>
    </>
  );
}

const iconBtnStyle = {
  padding:8, borderRadius:8, border:"none", background:"#eef2ff", display:"inline-flex", alignItems:"center", justifyContent:"center"
};
const linkBtnStyle = {...iconBtnStyle, background:"#e6f4ea"};
