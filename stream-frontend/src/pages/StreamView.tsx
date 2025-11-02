import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Hls from "hls.js";
import type Stream from "../interfaces/Stream";
import { api } from "../services/api";

const NGINX_RTMP_URL = import.meta.env.VITE_NGINX_RTMP_URL;

export const StreamView = () => {
  const { key } = useParams<{ key: string }>();
  const [stream, setStream] = useState<Stream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Fetch stream info from backend
  useEffect(() => {
    fetch(api.streams)
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((s: Stream) => s.key === key);
        setStream(found || null);
      })
      .catch(console.error);
  }, [key]);

  // Setup HLS video playback
  useEffect(() => {
    if (!key) return;
    const video = videoRef.current;
    if (!video) {
      console.log("Video element not yet mounted.");
      return;
    }

    const streamUrl = `${NGINX_RTMP_URL}/hls/${key}.m3u8`;
    const hls = new Hls();

    let retryCount = 0;
    const maxRetries = 10;
    const retryDelay = 3000; // 3 seconds

    const tryLoadStream = () => {
      console.log(`Attempting to load stream (try ${retryCount + 1}/${maxRetries})`);
      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retryCount < maxRetries) {
          retryCount++;
          console.warn(`Stream not ready, retrying in ${retryDelay / 1000}s...`);
          setTimeout(tryLoadStream, retryDelay);
        } else if (retryCount >= maxRetries) {
          console.error("Stream unavailable after multiple retries.");
        }
      });

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log("Manifest loaded successfully!");
        video.play().catch((err) => console.warn("Autoplay blocked:", err));
      });
    };

    tryLoadStream();

    return () => {
      hls.destroy();
    };
  }, [key, videoRef.current]);

  if (!stream) {
    return (
      <div className="p-8 text-gray-400">
        <p>Stream not found or offline.</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">{stream.title}</h1>

      <div className="w-full max-w-3xl bg-black rounded-lg overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          controls
          autoPlay
          muted
          className="w-full aspect-video bg-black"
        />
      </div>

      {stream.live ? (
        <span className="mt-3 px-3 py-1 bg-red-600 text-white text-sm rounded-full">
          LIVE
        </span>
      ) : (
        <span className="mt-3 px-3 py-1 bg-gray-600 text-white text-sm rounded-full">
          OFFLINE
        </span>
      )}
    </div>
  );
}
