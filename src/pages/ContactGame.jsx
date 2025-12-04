
import React, { useState } from "react";
import ReactionGame from "../components/ReactionGame";
import QuizGame from "../components/QuizGame";
import MemoryGame from "../components/MemoryGame";
import EndScreen from "../components/EndScreen";

export default function ContactGame() {

    const [nameUnlocked, setNameUnlocked] = useState(false);
    const [quizUnlocked, setQuizUnlocked] = useState(false);
    const [emailUnlocked, setEmailUnlocked] = useState(false);
    const [memoryCompleted, setMemoryCompleted] = useState(false);
    const [messageCompleted, setMessageCompleted] = useState(false);
    const [showEndScreen, setShowEndScreen] = useState(false);


    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userMessage, setUserMessage] = useState("");


    if (!nameUnlocked && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <ReactionGame onWin={() => setNameUnlocked(true)} />
            </div>
        );
    }


    if (nameUnlocked && !quizUnlocked && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md animate-fadeIn">
                    <h2 className="text-2xl font-bold mb-6 text-center text-cyan-400">
                        🧩 Étape 1 — Entrez votre nom
                    </h2>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (userName.trim().length > 0) setQuizUnlocked(true);
                        }}
                        className="flex flex-col gap-4"
                    >
                        <input
                            type="text"
                            placeholder="Votre nom..."
                            className="p-3 rounded-lg text-black"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            required
                        />

                        <button className="bg-cyan-500 py-2 rounded-lg mt-3 hover:bg-cyan-600">
                            Continuer →
                        </button>
                    </form>
                </div>
            </div>
        );
    }


    if (quizUnlocked && !emailUnlocked && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <QuizGame onSuccess={() => setEmailUnlocked(true)} />
            </div>
        );
    }


    if (emailUnlocked && !memoryCompleted && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md animate-fadeIn">
                    <h2 className="text-2xl font-bold mb-6 text-center text-green-400">
                        ✉ Étape 3 — Votre Email
                    </h2>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();

                            if (userEmail.trim() !== "") setMemoryCompleted(true);
                        }}
                        className="flex flex-col gap-4"
                    >
                        <input
                            type="email"
                            placeholder="Votre email..."
                            className="p-3 rounded-lg text-black"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            required
                        />

                        <button className="bg-green-500 py-2 rounded-lg mt-3 hover:bg-green-600">
                            Continuer →
                        </button>
                    </form>
                </div>
            </div>
        );
    }


    if (memoryCompleted && !messageCompleted && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <MemoryGame
                    onFinish={() => {

                        setMessageCompleted(true);
                    }}
                />
            </div>
        );
    }


    if (messageCompleted && !showEndScreen) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
                <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md animate-fadeIn">
                    <h2 className="text-2xl font-bold mb-6 text-center text-pink-400">
                        💬 Étape 5 — Votre Message
                    </h2>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();

                            setShowEndScreen(true);
                        }}
                        className="flex flex-col gap-4"
                    >
                        <textarea
                            placeholder="Votre message..."
                            className="p-3 rounded-lg text-black h-32"
                            value={userMessage}
                            onChange={(e) => setUserMessage(e.target.value)}
                            required
                        />

                        <button className="bg-pink-500 py-2 rounded-lg mt-3 hover:bg-pink-600">
                            Continuer →
                        </button>
                    </form>
                </div>
            </div>
        );
    }


    if (showEndScreen) {
        return (
            <EndScreen
                userName={userName}
                userEmail={userEmail}
                userMessage={userMessage}
            />
        );
    }


    return null;
}