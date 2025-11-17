import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const groups = [
    { name: "db.json", count: 1, route: "/dbjson" },
    { name: "Swagger", count: 2, route: "/swagger" },
    { name: "MockAPI", count: 3, route: "/mockapi" },
  ];

  return (
    <div className="p-10 text-white min-h-screen bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700">
      {/* TITLE */}
      <h1 className="text-5xl font-extrabold drop-shadow-xl">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500">
          Dashboard Overview
        </span>
      </h1>

      <p className="text-gray-200 mt-2 mb-10 text-lg">
        Яркая панель управления задачами: Todo, Sync, Swagger и MockAPI.
      </p>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Всего задач", value: 9, color: "from-pink-500 to-red-500" },
          { label: "Todo", value: 3, color: "from-yellow-400 to-orange-500" },
          { label: "Async", value: 3, color: "from-green-400 to-emerald-500" },
          { label: "Sync", value: 3, color: "from-blue-400 to-indigo-500" },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-2xl shadow-xl bg-gradient-to-br ${item.color} transform hover:-translate-y-2 transition-all`}
          >
            <div className="text-sm text-white/80">{item.label}</div>
            <div className="text-4xl font-bold mt-1 drop-shadow-lg">{item.value}</div>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold mb-6 drop-shadow-lg">Группы синхронизации</h2>

      {/* GROUP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g) => (
          <div
            key={g.name}
            className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2"
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold drop-shadow">{g.name}</div>
                <div className="text-sm text-gray-200">{g.count} задача(и)</div>
              </div>

              <Link
                to={g.route}
                className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 transition 
                           text-sm font-medium backdrop-blur-md"
              >
                Открыть →
              </Link>
            </div>

            <div className="text-gray-200 text-sm mt-4">
              Синхронизация выполняется отдельно для каждой группы.
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
