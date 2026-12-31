import React, { useEffect, useState } from "react";

const formatRemaining = (expiryDate) => {
  const remaining = expiryDate - Date.now();

  if (remaining <= 0) {
    return null;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours}h ${minutes}m ${seconds}s`;
};

const Countdown = ({ expiryDate }) => {
  const [label, setLabel] = useState(() =>
    expiryDate ? formatRemaining(expiryDate) : null
  );

  useEffect(() => {
    if (!expiryDate) {
      setLabel(null);
      return undefined;
    }

    setLabel(formatRemaining(expiryDate));

    const timer = setInterval(() => {
      const nextLabel = formatRemaining(expiryDate);
      setLabel(nextLabel);

      if (!nextLabel) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  if (!label) {
    return null;
  }

  return <div className="de_countdown">{label}</div>;
};

export default Countdown;
