import { useEffect, useState } from "react";
import StreamCard from "../components/StreamCard";
import type Stream from "../interfaces/Stream";
import { api } from "../services/api";

export const Home = () => {
    const [streams, setStreams] = useState<Stream[]>([]);

  useEffect(() => {
    fetch(`${api.streams}?live=true`)
      .then((res) => res.json())
      .then(setStreams)
      .catch(console.error);
  }, []);
   return ( <div className="p-6">
      <div className="p-6 text-2xl">🏠 Home — Live Streams Feed</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {streams.map((s) => (
          <StreamCard key={s.id} id={s.id} title={s.title} streamKey={s.key} />
        ))}
      </div>
    </div>) 
}
