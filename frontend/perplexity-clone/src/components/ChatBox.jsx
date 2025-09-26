import { useEffect, useState } from 'react';

export default function ChatBox({ channels }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!channels.length) return;
    const es = new EventSource(`http://localhost:5000/stream?channels=${channels.join(',')}`);

    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setMessages((prev) => [...prev, data]);
      } catch {}
    };

    es.addEventListener('end', () => es.close());
    return () => es.close();
  }, [channels]);

  return (
    <div className="border p-4 h-96 overflow-y-scroll bg-gray-50">
      {messages.map((msg, i) => (
        <div key={i} className="mb-2 p-2 border rounded bg-white">
          <pre>{JSON.stringify(msg, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}
