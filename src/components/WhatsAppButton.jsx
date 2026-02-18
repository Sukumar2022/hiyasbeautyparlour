import React from "react";
import { Link } from "react-router-dom";

const WhatsAppButton = ({ children}) => {
  const ph='7059192402';
  const msg="Hello Sangita! তোমার Hiya's Beauty Parlour নিয়ে আমার কিছু জিজ্ঞাসা ছিল। তুমি যখন free হবে আমাকে reply করো। :)";
  const encodedMessage = encodeURIComponent(msg);
  const url = `https://wa.me/${ph}?text=${encodedMessage}`;
  return ( 
    <Link 
      to={url}
      target="_blank"
      rel="noopener noreferrer"
      
    >
    <button className="d-btn">
    {children}
    </button>
    </Link>
  );
};

export default WhatsAppButton;
