import React, { useState } from 'react';

export default function Stars({ rating, setRating }) {
  const [h, setH] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`star${(h || rating) >= i ? ' filled' : ''}`}
          onClick={() => setRating && setRating(i)}
          onMouseEnter={() => setRating && setH(i)}
          onMouseLeave={() => setRating && setH(0)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
