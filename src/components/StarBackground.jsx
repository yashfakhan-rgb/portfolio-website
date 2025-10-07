import React, { useState, useEffect } from 'react';

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    generateStars();
    generateMeteors(); // generate initial meteors

    const handleResize = () => {
      generateStars();
    };

    window.addEventListener('resize', handleResize);

    const interval = setInterval(generateMeteors, 4000); // add meteors every 4s

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(interval);
    };
  }, []);

  const generateStars = () => {
    const numberOfStars = Math.floor((window.innerWidth * window.innerHeight) / 10000);
    const newStars = [];

    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 3 + 3,
      });
    }

    setStars(newStars);
  };

  const generateMeteors = () => {
    const numberOfMeteors = 3 + Math.floor(Math.random() * 2); // 3–4 meteors
    const newMeteors = [];

    for (let i = 0; i < numberOfMeteors; i++) {
      const id = Date.now() + i;
      newMeteors.push({
        id,
        size: Math.random() * 2 + 1,
        x: Math.random() * 80,
        y: Math.random() * 20,
        delay: Math.random() * 2,
        duration: Math.random() * 3 + 2,
      });

      // Automatically remove meteor after animation ends
      setTimeout(() => {
        setMeteors((prev) => prev.filter((m) => m.id !== id));
      }, (newMeteors[i].delay + newMeteors[i].duration) * 1000);
    }

    setMeteors((prev) => [...prev, ...newMeteors]);
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="star animate-pulse-subtle absolute"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
          }}
        />
      ))}

      {/* Meteors */}
      {meteors.map((meteor) => (
        <div
          key={`meteor-${meteor.id}`}
          className="meteor absolute"
          style={{
            width: `${meteor.size * 50}px`,
            height: `${meteor.size * 2}px`,
            left: `${meteor.x}%`,
            top: `${meteor.y}%`,
            animation: `meteor ${meteor.duration}s linear ${meteor.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
};
