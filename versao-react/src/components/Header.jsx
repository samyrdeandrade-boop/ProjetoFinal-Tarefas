import { useState, useEffect } from "react";

function Header({ onOpenPreferences }) {
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const time = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });

    const date = now.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <header className="app-header">
            <div className="brand">
                <h1>
                    TaskFlow Pro <span>1.0</span>
                </h1>
                <p>Organize. Priorize. Realize.</p>
            </div>

            <div className="header-tools">
                <button
                    type="button"
                    className="preferences-button"
                    aria-label="Preferências"
                    title="Preferências"
                    onClick={onOpenPreferences}
                >
                    ⚙
                </button>

                <div className="datetime">
                    <span id="clock">{time}</span>
                    <span id="date">{date}</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
