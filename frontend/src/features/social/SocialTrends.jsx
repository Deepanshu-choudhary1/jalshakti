// import React from "react";
// import { useEffect, useState } from "react";
// import api from "../../services/api";
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
// import useWebSocket from "../../hooks/useWebSocket";

// const COLORS = ["#00C49F", "#FF8042", "#FFBB28", "#8884d8"];

// export default function SocialTrends() {
//   const [trends, setTrends] = useState({ sentiments: [], keywords: [], feed: [] });
//   const newSocial = useWebSocket("social_update");

//   useEffect(() => {
//     api.get("/social/trends").then((res) => setTrends(res.data));
//   }, []);

//   useEffect(() => {
//     if (newSocial) {
//       setTrends((prev) => ({
//         ...prev,
//         feed: [newSocial, ...prev.feed].slice(0, 10), // keep latest 10 posts
//       }));
//     }
//   }, [newSocial]);

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       {/* Sentiment Pie */}
//       <div className="bg-white shadow rounded-xl p-4">
//         <h2 className="font-bold mb-2">Sentiment Analysis</h2>
//         <ResponsiveContainer width="100%" height={300}>
//           <PieChart>
//             <Pie
//               data={trends.sentiments}
//               dataKey="value"
//               nameKey="type"
//               outerRadius={100}
//               fill="#0077B6"
//               label
//             >
//               {trends.sentiments.map((_, i) => (
//                 <Cell key={i} fill={COLORS[i % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Keywords */}
//       <div className="bg-white shadow rounded-xl p-4">
//         <h2 className="font-bold mb-2">Trending Keywords</h2>
//         <div className="flex flex-wrap gap-2">
//           {trends.keywords.map((k, i) => (
//             <span
//               key={i}
//               className="px-3 py-1 bg-ocean-light text-white rounded-full shadow"
//             >
//               #{k}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Live Feed */}
//       <div className="bg-white shadow rounded-xl p-4">
//         <h2 className="font-bold mb-2">Live Feed</h2>
//         <ul className="space-y-2 max-h-80 overflow-y-auto">
//           {trends.feed.map((p, i) => (
//             <li key={i} className="border-b pb-2">
//               <p className="text-sm">{p.text}</p>
//               <span className="text-xs text-gray-500">{p.user} • {p.time}</span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#00C49F", "#FF8042", "#FFBB28", "#8884d8"];
const HAZARD_TYPES = ["Flooding", "Storm", "High Tide", "Tsunami"];
const KEYWORDS_POOL = ["#flood", "#stormalert", "#coastsafety", "#evacuate", "#hazard"];

export default function SocialTrends() {
  const [trends, setTrends] = useState({
    sentiments: [
      { type: "Positive", value: 40 },
      { type: "Neutral", value: 30 },
      { type: "Negative", value: 30 },
    ],
    keywords: ["#flood", "#stormalert", "#coastsafety"],
    feed: [],
  });

  // Simulate incoming live social posts
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random sentiment updates
      const newSentiments = trends.sentiments.map((s) => ({
        ...s,
        value: Math.max(5, Math.min(60, s.value + (Math.random() - 0.5) * 10)),
      }));

      // Generate a random keyword
      const newKeyword = KEYWORDS_POOL[Math.floor(Math.random() * KEYWORDS_POOL.length)];

      // Generate a random feed post
      const newPost = {
        text: `${HAZARD_TYPES[Math.floor(Math.random() * HAZARD_TYPES.length)]} reported nearby!`,
        user: `User${Math.floor(Math.random() * 100)}`,
        time: new Date().toLocaleTimeString(),
      };

      setTrends((prev) => ({
        sentiments: newSentiments,
        keywords: [newKeyword, ...prev.keywords].slice(0, 5),
        feed: [newPost, ...prev.feed].slice(0, 10),
      }));
    }, 5000); // every 5 seconds

    return () => clearInterval(interval);
  }, [trends]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Sentiment Pie */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="font-bold mb-2">Sentiment Analysis</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={trends.sentiments}
              dataKey="value"
              nameKey="type"
              outerRadius={100}
              label
            >
              {trends.sentiments.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Keywords */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="font-bold mb-2">Trending Keywords</h2>
        <div className="flex flex-wrap gap-2">
          {trends.keywords.map((k, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-ocean-light text-white rounded-full shadow"
            >
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Live Feed */}
      <div className="bg-white shadow rounded-xl p-4">
        <h2 className="font-bold mb-2">Live Feed</h2>
        <ul className="space-y-2 max-h-80 overflow-y-auto">
          {trends.feed.map((p, i) => (
            <li key={i} className="border-b pb-2">
              <p className="text-sm">{p.text}</p>
              <span className="text-xs text-gray-500">{p.user} • {p.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
