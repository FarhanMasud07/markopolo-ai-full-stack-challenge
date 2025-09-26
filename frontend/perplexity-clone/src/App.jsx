import { useState } from 'react';
import DataSourceSelector from './components/DataSourceSelector';
import ChannelSelector from './components/ChannelSelector';
import ChatBox from './components/ChatBox';

export default function App() {
  const [dataSources, setDataSources] = useState([]);
  const [channels, setChannels] = useState([]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Campaign Chat Interface</h1>
      <DataSourceSelector selected={dataSources} setSelected={setDataSources} />
      <ChannelSelector selected={channels} setSelected={setChannels} />
      {channels.length > 0 && <ChatBox channels={channels} />}
    </div>
  );
}
