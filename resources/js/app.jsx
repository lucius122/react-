import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

function App() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-[420px] text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    🎉 React Berhasil Terpasang
                </h1>

                <p className="text-gray-500 mb-6">
                    Laravel 12 + React + Tailwind v4
                </p>

                <div className="bg-gray-100 rounded-xl p-4 mb-6">
                    <span className="inline-block px-4 py-2 bg-green-500 text-white rounded-full font-semibold">
                        ✅ INSTALL SUCCESS
                    </span>
                </div>

                <button className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition font-semibold">
                    Mulai Development 🚀
                </button>
            </div>
        </div>
    );
}

createRoot(document.getElementById('app')).render(<App />);
