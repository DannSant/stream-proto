import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store";
import { useState } from "react";
import { setUser } from "../slices/userSlice";
import { api } from "../services/api";
export const ProfileInfoTab = () => {
    const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const [displayName, setDisplayName] = useState(user.displayName || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(api.updateDisplayName, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.idToken}`,
        },
        body: JSON.stringify({ userId: user.id, newDisplayName: displayName }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update");

      // Update Redux
      dispatch(setUser({ ...user, displayName }));

      setMessage("✅ Display name updated successfully!");
    } catch (error: any) {
      console.error(error);
      setMessage("❌ " + error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={handleUpdate} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2 text-gray-300">
          Display Name
        </label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      {message && (
        <p
          className={`text-sm ${
            message.startsWith("✅") ? "text-green-400" : "text-red-400"
          }`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded font-semibold disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
