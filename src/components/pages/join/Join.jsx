import React from "react";
import { FilloutStandardEmbed } from "@fillout/react";
import "@fillout/react/style.css";
import "./Join.css";

const Join = () => {
  return (
    <div className="join-container ecg-shell">
      <header className="ecg-pagehead">
        <h1 className="ecg-pagehead-title ecg-mask">
          <span>Join Our Club</span>
        </h1>
        <p className="ecg-pagehead-deck ecg-enter" style={{ "--ecg-i": 1 }}>
          Fill out the form below to apply for one of our teams!
        </p>
      </header>
      <div className="join-form ecg-enter" style={{ "--ecg-i": 2 }}>
        <FilloutStandardEmbed
          filloutId="27K2gUBp3Zus"
          dynamicResize
        />
      </div>
    </div>
  );
};

export default Join;
