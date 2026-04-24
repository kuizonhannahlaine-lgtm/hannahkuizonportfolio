import React, { useState } from "react";
import "../style/Home.css";

const academicComps = [
    { title: "Division Technolympics 2017", event: "Webpage Design (DepEd Tanauan)", result: "🥉 3rd Place" },
    { title: "Division Technolympics 2019", event: "Computer System Servicing (DepEd Tanauan)", result: "🥈 2nd Place" },
    { title: "Engineering Cup 2024", event: "Quiz Bee", result: "🏆 Champion" },
    { title: "Engineering Cup 2025", event: "Quiz Bee", result: "🎯 Participant" },
    { title: "Engineering Cup 2024", event: "Acapella", result: "🎤 Participant" },
];

const sportsComps = [
    { title: "Engineering Cup 2024-2025", event: "Rubik's Cube", result: "🏆 Champion (1st → 2nd Year)" },
    { title: "BraveEvolution 2024-2025", event: "Rubik's Cube", result: "🏆 Champion (1st → 2nd Year)" },
    { title: "BraveEvolution 2025", event: "Battle of The Bands, Senior Division", result: "🎸 Participant" },
];

function CompCard({ item }) {
    return (
        <div className="comp-card">
            <div className="comp-result-badge">{item.result}</div>
            <h3 className="comp-title">{item.title}</h3>
            <p className="comp-event">{item.event}</p>
        </div>
    );
}

function Competitions() {
    const [tab, setTab] = useState("academic");

    return (
        <section id="competitions" className="section-page">
            <div className="section-container">

                <div className="section-header">
                    <h2>Competitions Joined</h2>
                    <p>Academic and sports competitions I have participated in and won.</p>
                </div>

                <div className="comp-tabs">
                    <button
                        className={`comp-tab-btn ${tab === "academic" ? "active" : ""}`}
                        onClick={() => setTab("academic")}
                    >
                        📚 Academic
                    </button>
                    <button
                        className={`comp-tab-btn ${tab === "sports" ? "active" : ""}`}
                        onClick={() => setTab("sports")}
                    >
                        🏅 Sports
                    </button>
                </div>

                <div className="comp-grid">
                    {(tab === "academic" ? academicComps : sportsComps).map((item, i) => (
                        <CompCard key={i} item={item} />
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Competitions;