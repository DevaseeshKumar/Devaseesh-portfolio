// src/components/SpaceBackground.jsx
import React, { useEffect, useRef, useState } from "react";

const SpaceBackground = () => {
  const containerRef = useRef(null);
  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains("dark")
  );

  // Listen for theme toggle
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const starsContainer = containerRef.current;
    if (!starsContainer) return;

    // Clear existing stars + meteors
    starsContainer.innerHTML = "";

    // Update background based on theme
    starsContainer.style.background = isDark
      ? "radial-gradient(ellipse at bottom, #0b0c2b 0%, #000010 100%)"
      : "radial-gradient(ellipse at bottom, #ffffff 0%, #e5edff 100%)";

    // Generate stars
for (let i = 0; i < 100; i++) {   // ✅ fewer stars (100 instead of 200)
  const star = document.createElement("div");
  star.className = "stars";

  const size = Math.random() * 2 + 1; // 1px – 3px
  star.style.top = `${Math.random() * 100}vh`;
  star.style.left = `${Math.random() * 100}vw`;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;

  // Brighter stars glow more
  star.style.background = isDark ? "white" : "#8aa5d4";
  star.style.opacity = `${Math.random() * 0.8 + 0.2}`;
  star.style.boxShadow = `0 0 ${size * 4}px ${isDark ? "white" : "#a9bfe5"}`;

  // Vary twinkle duration for natural feel
  star.style.animationDuration = `${Math.random() * 3 + 2}s`;

  starsContainer.appendChild(star);
}


    // Generate fixed meteors with random delays & durations
    for (let i = 0; i < 28; i++) {
      const meteor = document.createElement("div");
      meteor.className = "meteor";
      meteor.style.top = `${Math.random() * 60 - 25}vh`;
      meteor.style.left = `${Math.random() * 100}vw`;
      meteor.style.width = `${Math.random() * 4 + 4}px`;
      meteor.style.height = `${Math.random() * 75 + 45}px`;
      meteor.style.animationDuration = `${Math.random() * 7 + 8}s`;
      meteor.style.animationDelay = `${-Math.random() * 15}s`;
      meteor.style.opacity = "0"; // 🔥 hidden until animation kicks in
      meteor.style.background = isDark
        ? "linear-gradient(to top, #fff5d4, #fb923c 14%, rgba(96,165,250,.5) 40%, transparent)"
        : "linear-gradient(to top, #8f603a, #d39a60 14%, rgba(132,163,212,.5) 40%, transparent)";
      starsContainer.appendChild(meteor);
    }
  }, [isDark]);

  return <div className="space-bg" aria-hidden="true"><div ref={containerRef} className="absolute inset-0" /></div>;
};

export default SpaceBackground;
