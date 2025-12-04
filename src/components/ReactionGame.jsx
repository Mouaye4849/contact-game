import React, { useState, useEffect, useRef } from "react";

export default function ReactionGame({ onWin }) {
    const [showButton, setShowButton] = useState(false);
    const [message, setMessage] = useState("🧠 Préparez-vous...");
    const [attempts, setAttempts] = useState(3);
    const roundTimeoutRef = useRef(null);

    useEffect(() => {
        console.log("[Reaction] mounted");
        startRound();
        return () => {
            clearAllTimers();
            console.log("[Reaction] unmounted / cleanup");
        };

    }, []);

    const clearAllTimers = () => {
        if (roundTimeoutRef.current) {
            clearTimeout(roundTimeoutRef.current);
            roundTimeoutRef.current = null;
        }
    };

    const startRound = () => {
        clearAllTimers();
        setShowButton(false);
        setMessage("🧠 Préparez-vous...");

        const randomTime = Math.random() * 900 + 300;
        console.log("[Reaction] next button in ms:", Math.round(randomTime));
        roundTimeoutRef.current = setTimeout(() => {
            setShowButton(true);
            setMessage("👉 Cliquez VITE !");
            console.log("[Reaction] button shown");
        }, randomTime);
    };

    const handleClick = () => {
        if (!showButton) return;
        setMessage("🎉 Bravo ! Réflexe incroyable !");
        console.log("[Reaction] clicked - WIN -> calling onWin()");

        setTimeout(() => {
            onWin && onWin();
        }, 600);
    };

    const handleMiss = () => {

        setAttempts((prev) => {
            const next = prev - 1;
            if (next > 0) {
                setMessage(`❌ Trop lent ! Il vous reste ${next} essais`);
                console.log("[Reaction] missed - attempts left:", next);
                setShowButton(false);

                roundTimeoutRef.current = setTimeout(() => startRound(), 800);
            } else {
                setMessage("💀 Échec… Plus d'essais — Réessayer");
                console.log("[Reaction] missed - no attempts left");
                setShowButton(false);
            }
            return next;
        });
    };


    useEffect(() => {
        if (showButton) {
            const maxReaction = 600;
            const t = setTimeout(() => {

                handleMiss();
            }, maxReaction);
            return () => clearTimeout(t);
        }

    }, [showButton]);

    return (
        <div className="flex flex-col items-center gap-6 text-center p-6">
            <p className="text-xl text-cyan-400">{message}</p>

            {showButton ? (
                <button
                    onClick={handleClick}
                    className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white text-xl rounded-lg shadow-lg animate-pulse"
                >
                    🔥 Cliquez ici !
                </button>
            ) : (
                <div className="w-48 h-12 flex items-center justify-center bg-gray-800 rounded-md">
                    <span className="text-sm text-gray-300">... </span>
                </div>
            )}

            <p className="text-md text-yellow-300">
                Tentatives restantes: {attempts}
            </p>


            {attempts <= 0 && (
                <div className="mt-4">
                    <button
                        onClick={() => {
                            setAttempts(3);
                            setMessage("🧠 Préparez-vous...");
                            startRound();
                            console.log("[Reaction] restart after fail");
                        }}
                        className="px-4 py-2 bg-blue-600 rounded-md"
                    >
                        Réessayer 🔁
                    </button>
                </div>
            )}
        </div>
    );
}