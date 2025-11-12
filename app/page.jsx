'use client';

import { useEffect, useState } from 'react';

const storyMoments = [
  {
    marker: '0s',
    line: "Rain-soaked rooftops glisten as Spider-Man watches over a quiet, sleeping city.",
  },
  {
    marker: '5s',
    line: "Down below, Pikachu traces lightning arcs in puddles, missing the cheers of friends back home.",
  },
  {
    marker: '10s',
    line: "Spider-Man swings low, sensing Pikachu's lonely sparks flicker blue instead of bright gold.",
  },
  {
    marker: '15s',
    line: "They share a rain-shelter rooftop snack; Pikachu offers a berry, but the storm washes its sweetness away.",
  },
  {
    marker: '22s',
    line: "Spider-Man hums Aunt May's lullaby; Pikachu's cheeks glow softly, casting hopeful shadows on the clouds.",
  },
  {
    marker: '27s',
    line: "When the storm clears, they promise to remember tonight whenever the sky turns gray again.",
  },
  {
    marker: '30s',
    line: "They part with a quiet fist bump, both hearts a little lighter in the gentle drizzle.",
  },
];

export default function Page() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timers = storyMoments.map((_, index) =>
      setTimeout(() => {
        setVisibleCount((current) => Math.max(current, index + 1));
      }, index * 4000)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <main>
      <h1>Stormlight Promise</h1>
      <p className="story-intro">
        Follow this 30-second, rain-kissed tale where Spider-Man and Pikachu find comfort in each other's courage.
      </p>

      <ul className="storyline">
        {storyMoments.map(({ marker, line }, index) => (
          <li key={marker} className={index < visibleCount ? 'visible' : ''}>
            <span className="story-time">{marker}</span>
            <span className="story-text">{line}</span>
          </li>
        ))}
      </ul>

      <footer>
        <span>
          <span className="character-icon" aria-hidden>🕷️</span>
          <strong>Spider-Man</strong>
        </span>
        <span>
          <strong>Pikachu</strong>
          <span className="character-icon" aria-hidden>⚡</span>
        </span>
      </footer>
    </main>
  );
}
