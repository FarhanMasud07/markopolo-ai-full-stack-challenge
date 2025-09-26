export default function DataSourceSelector({ selected, setSelected }) {
  const sources = ['GTM', 'Facebook Pixel', 'Google Ads Tag', 'Shopify', 'CRMs'];

  const toggle = (src) => {
    setSelected((prev) =>
      prev.includes(src) ? prev.filter((s) => s !== src) : [...prev, src].slice(0, 3)
    );
  };

  return (
    <div className="mb-4">
      <h2 className="font-bold mb-2">Select Data Sources (3 max)</h2>
      <div className="flex gap-2 flex-wrap">
        {sources.map((src) => (
          <button
            key={src}
            onClick={() => toggle(src)}
            className={`px-2 py-1 border rounded ${
              selected.includes(src) ? 'bg-blue-500 text-white' : ''
            }`}
          >
            {src}
          </button>
        ))}
      </div>
    </div>
  );
}
