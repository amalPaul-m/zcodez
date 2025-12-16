import React, { useState, useEffect } from "react";
import "./text-fade.css";

const texts = [
  "Hello, welcome to Zcodez!",
  "مرحباً، أهلاً بكم في Zcodez!",
  "Hola, ¡bienvenido a Zcodez!"
];

const TextFade = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-container absolute inset-0 flex items-center justify-center pointer-events-none text-white text-3xl tracking-widest ">
      {texts.map((text, index) => (
        <span
          key={index}
          className={index === currentIndex ? "active" : ""}
        >
          {text}
        </span>
      ))}
    </div>
  );
};

export default TextFade;
