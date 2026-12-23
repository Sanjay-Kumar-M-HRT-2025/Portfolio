import { useState } from 'react';

export default function DrawingCompare({ drawing: Drawing, label, caption }) {
  const [split, setSplit] = useState(50);

  return (
    <figure className="demo">
      <div className="compare" style={{ '--split': `${split}%` }}>
        <Drawing />
        <div className="compare-top">
          <Drawing finished />
        </div>
        <span className="compare-handle" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={label}
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
