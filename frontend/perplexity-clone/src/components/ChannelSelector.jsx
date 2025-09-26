export default function ChannelSelector({ selected, setSelected }) {
  const channels = ['Email', 'SMS', 'Push', 'WhatsApp', 'Messenger', 'Ads'];

  const toggle = (ch) => {
    setSelected((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch].slice(0, 4)
    );
  };

  return (
    <div className="mb-4">
      <h2 className="font-bold mb-2">Select Channels (4 max)</h2>
      <div className="flex gap-2 flex-wrap">
        {channels.map((ch) => (
          <button
            key={ch}
            onClick={() => toggle(ch)}
            className={`px-2 py-1 border rounded ${
              selected.includes(ch) ? 'bg-green-500 text-white' : ''
            }`}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  );
}
