import { useEffect, useState } from 'react';

export default function Home() {
  const [feed, setFeed] = useState([]);

  useEffect(() => {
    // Placeholder: will fetch YouTube whitelist later
    setFeed([
      { id: 1, title: "Welcome to Focus Feeds!", url: "#" },
      { id: 2, title: "Your clean YouTube feed will appear here.", url: "#" }
    ]);
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>🎯 Focus Feeds</h1>
      <p>Only see the content you choose.</p>
      <ul>
        {feed.map(item => (
          <li key={item.id}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}