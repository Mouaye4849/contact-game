import React, { useState, useEffect } from "react";

export default function MemoryGame({ onFinish }) {
    const cardsArray = [
        { id: 1, value: "💻" },
        { id: 2, value: "🔥" },
        { id: 3, value: "⚡" },
        { id: 4, value: "💻" },
        { id: 5, value: "🔥" },
        { id: 6, value: "⚡" },
    ];

    const shuffled = cardsArray.sort(() => Math.random() - 0.5);

    const [cards, setCards] = useState(shuffled);
    const [openCards, setOpenCards] = useState([]);
    const [matched, setMatched] = useState([]);

    const handleClick = (index) => {
        if (openCards.length === 2 || openCards.includes(index)) return;
        setOpenCards([...openCards, index]);
    };

    useEffect(() => {
        if (openCards.length === 2) {
            const [first, second] = openCards;

            if (cards[first].value === cards[second].value) {
                setMatched([...matched, cards[first].value]);
            }

            setTimeout(() => setOpenCards([]), 700);
        }
    }, [openCards]);

    useEffect(() => {
        if (matched.length === 3) {
            setTimeout(() => onFinish(), 800);
        }
    }, [matched, onFinish]);

    return (
        <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md text-center animate-fadeIn">
            <h2 className="text-2xl font-bold text-pink-400 mb-4">
                🧠 Étape 4 — Memory Game
            </h2>

            <p className="text-gray-300 mb-4">Trouvez toutes les paires pour continuer !</p>

            <div className="grid grid-cols-3 gap-4">
                {cards.map((card, index) => {
                    const isFlipped = openCards.includes(index) || matched.includes(card.value);

                    return (
                        <div
                            key={index}
                            onClick={() => handleClick(index)}
                            className="h-20 flex items-center justify-center bg-black border border-gray-700 rounded-lg cursor-pointer text-3xl"
                        >
                            {isFlipped ? card.value : "❔"}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}