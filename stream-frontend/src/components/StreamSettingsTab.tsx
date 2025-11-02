import { useSelector } from "react-redux";
import { type RootState } from "../store";
import { useState } from "react";
import { api } from "../services/api";

export const StreamSettingsTab = () => {
     const user = useSelector((state: RootState) => state.user);
  const [streamKey, setStreamKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchStreamKey = async () => {
    if (!user.streamRef) return;
    setLoading(true);
    try {        
      const res = await fetch(api.streamKey, {
        headers: { Authorization: `Bearer ${user.idToken}` },
      });
      const data = await res.json();
      setStreamKey(data.key);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const regenerateKey = async () => {
    if (!user.streamRef) return;
    const confirm = window.confirm(
      "Are you sure you want to revoke and recreate your stream key?"
    );
    if (!confirm) return;

    try {
      const res = await fetch(api.streamKey, {
        method: "POST",
        headers: { Authorization: `Bearer ${user.idToken}` },
      });
      const data = await res.json();
      setStreamKey(data.key);
    } catch (err) {
      console.error(err);
    }
  };
   return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Stream Settings</h2>
      <p className="text-gray-300 mb-4">
        Manage your unique stream key used for OBS broadcasting.
      </p>

      <div className="bg-gray-700 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-400 mb-2">Your stream key:</p>
        <code className="bg-gray-800 px-3 py-1 rounded text-sm break-all">
          {loading ? "Loading..." : streamKey || "Click 'Show Key' below"}
        </code>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={fetchStreamKey}
          className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded text-sm"
        >
          Show Key
        </button>
        <button
          onClick={regenerateKey}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
        >
          Revoke & Recreate
        </button>
      </div>
    </div>
  );
}
