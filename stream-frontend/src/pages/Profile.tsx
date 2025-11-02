import { useState } from "react";
import {ProfileInfoTab} from "../components/ProfileInfoTab";
import {StreamSettingsTab} from "../components/StreamSettingsTab";

export function Profile() {
  const [activeTab, setActiveTab] = useState<"info" | "stream">("info");

  return (
    <div className="p-6 text-white min-h-screen bg-gray-900">
      <h1 className="text-3xl font-bold mb-6">Your Profile</h1>

      {/* Tabs header */}
      <div className="flex space-x-6 border-b border-gray-700 mb-6">
        <button
          onClick={() => setActiveTab("info")}
          className={`pb-2 text-sm font-semibold transition-colors ${
            activeTab === "info"
              ? "border-b-2 border-indigo-500 text-indigo-400"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          Account Info
        </button>

        <button
          onClick={() => setActiveTab("stream")}
          className={`pb-2 text-sm font-semibold transition-colors ${
            activeTab === "stream"
              ? "border-b-2 border-indigo-500 text-indigo-400"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          Stream Settings
        </button>
      </div>

      {/* Active tab content */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md">
        {activeTab === "info" ? <ProfileInfoTab /> : <StreamSettingsTab />}
      </div>
    </div>
  );
}
