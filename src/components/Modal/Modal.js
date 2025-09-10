import React from "react";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={overlayStyle}>
      <div onClick={(e) => e.stopPropagation()} style={modalStyle}>
        <button onClick={onClose} style={{position:"absolute", right:12, top:10, border:0, background:"transparent", cursor:"pointer"}}>✖</button>
        {children}
      </div>
    </div>
  );
}

const overlayStyle = { position:"fixed", inset:0, background:"rgba(2,6,23,0.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999 };
const modalStyle = { width:"90%", maxWidth:680, background:"var(--card)", borderRadius:10, padding:16, position:"relative" };
