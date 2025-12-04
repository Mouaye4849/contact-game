import React, { useState, useEffect } from "react";

export default function QuizGame({ onSuccess }) {
    const questions = [
        {
            question: "💻 Que signifie HTML ?",
            options: [
                "HyperText Makeup Language",
                "HyperText Markup Language",
                "Hyper Transfer Marking Language",
                "HighText Machine Language",
            ],
            answer: "HyperText Markup Language",
        },
        {
            question: "⚡ Quel langage permet d’ajouter de l’interactivité à une page web ?",
            options: ["Python", "JavaScript", "PHP", "C"],
            answer: "JavaScript",
        },
        {
            question: "🎨 Quel outil sert à styliser une page web ?",
            options: ["CSS", "MySQL", "React", "Git"],
            answer: "CSS",
        },
        {
            question: "🧠 Que fait console.log() en JavaScript ?",
            options: [
                "Crée une variable",
                "Affiche un message dans la console",
                "Ferme la page web",
                "Installe une dépendance",
            ],
            answer: "Affiche un message dans la console",
        },
        {
            question: "⚙ Quelle commande permet d'installer un package en JavaScript ?",
            options: ["git install", "js add", "npm install", "node get"],
            answer: "npm install",
        },
        {
            question: "📦 Quel est le rôle de Git ?",
            options: [
                "Héberger une image",
                "Gérer les versions d’un projet",
                "Créer une base de données",
                "Compiler du code",
            ],
            answer: "Gérer les versions d’un projet",
        },
        {
            question: "🔧 React est…",
            options: [
                "Un langage de programmation",
                "Une base de données",
                "Une bibliothèque JavaScript",
                "Un système d’exploitation",
            ],
            answer: "Une bibliothèque JavaScript",
        },
        {
            question: "🌐 Que signifie CSS ?",
            options: [
                "Creative Style Syntax",
                "Cascading Style Sheets",
                "Color System Software",
                "Central Style System",
            ],
            answer: "Cascading Style Sheets",
        },
        {
            question: "🧩 Que signifie 'API' ?",
            options: [
                "Automated Program Integration",
                "Application Programming Interface",
                "Advanced Program Interaction",
                "Accessible Page Index",
            ],
            answer: "Application Programming Interface",
        },
        {
            question: "🟦 À quoi sert useState() dans React ?",
            options: [
                "Créer un style CSS",
                "Gérer l’état d’un composant",
                "Envoyer un email",
                "Créer une route",
            ],
            answer: "Gérer l’état d’un composant",
        },
    ];

    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        const randomQ = questions[Math.floor(Math.random() * questions.length)];
        setCurrentQuestion(randomQ);
    }, []);

    const handleAnswer = (option) => {
        if (option === currentQuestion.answer) {
            setFeedback("🎉 Bonne réponse !");
            setTimeout(() => onSuccess(), 1000);
        } else {
            setFeedback("❌ Mauvaise réponse… Essayez encore !");
        }
    };

    if (!currentQuestion) return null;

    return (
        <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md text-center fade-in">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                🧩 Étape 2 — Quiz Programmation
            </h2>

            <p className="text-xl mb-6">{currentQuestion.question}</p>

            <div className="flex flex-col gap-3">
                {currentQuestion.options.map((option) => (
                    <button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        className="bg-blue-600 hover:bg-blue-700 py-2 rounded-lg"
                    >
                        {option}
                    </button>
                ))}
            </div>

            {feedback && (
                <p className="mt-4 text-lg text-cyan-300 animate-pulse">{feedback}</p>
            )}
        </div>
    );
}