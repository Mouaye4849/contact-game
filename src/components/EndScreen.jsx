// src/components/EndScreen.jsx
import React, { useEffect } from "react";
import confetti from "canvas-confetti";

export default function EndScreen({ userName, userEmail, userMessage }) {
    useEffect(() => {
        // إطلاق confetti مرة واحدة عند mount
        confetti({
            particleCount: 180,
            spread: 90,
            origin: { y: 0.4 },
        });
    }, []);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
            <div className="bg-gradient-to-br from-gray-900/60 to-black/60 backdrop-blur-md p-8 rounded-2xl max-w-lg w-full text-center shadow-2xl">
                <h1 className="text-4xl font-extrabold text-green-400 mb-4 glow">
                    🎉 Félicitations, vous avez gagné ! 🎉
                </h1>

                <p className="text-lg text-gray-300 mb-6">
                    Merci — votre participation est bien enregistrée pour le défi.
                </p>

                <div className="bg-gray-800 p-6 rounded-lg text-left mx-auto max-w-md shadow-lg">
                    <p className="mb-2">
                        <span className="text-cyan-400 font-semibold">👤 Nom :</span>{" "}
                        <span className="text-gray-100">{userName || "—"}</span>
                    </p>
                    <p className="mb-2">
                        <span className="text-blue-400 font-semibold">✉ Email :</span>{" "}
                        <span className="text-gray-100">{userEmail || "—"}</span>
                    </p>
                    <p className="mb-2">
                        <span className="text-pink-400 font-semibold">💬 Message :</span>{" "}
                        <span className="text-gray-100">{userMessage || "—"}</span>
                    </p>
                </div>

                <p className="mt-6 text-green-300 text-xl font-semibold animate-pulse">
                    🍀 Bonne chance pour le concours — nous vous contacterons si vous gagnez !
                </p>

                {/* زر للعودة أو إعادة المحاولة */}
                <div className="mt-6 flex gap-3 justify-center">
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 rounded-md bg-cyan-600 hover:bg-cyan-700"
                    >
                        Recommencer
                    </button>
                </div>
            </div>
        </div>
    );
}