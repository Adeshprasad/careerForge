import { useState, useEffect } from "react";
import "./ShowcasePanel.css";

import dashboard from "../assets/dashboard.png";
import analytics from "../assets/analytics1.png";
import addApplication from "../assets/addApplication.png";

const slides = [
    {
        img: dashboard,
        title: "Track every application",
        text: "See all your applications and their status in one dashboard."
    },
    {
        img: analytics,
        title: "Understand your job search",
        text: "Analytics show how your applications progress over time."
    },
    {
        img: addApplication,
        title: "Add applications in seconds",
        text: "Log companies, notes, follow-ups and resumes easily."
    }
];

function ShowcasePanel() {

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((current) => (current + 1) % slides.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const slide = slides[index];

    return (
        <aside className="showcase-panel">

            <img
                key={slide.img}
                src={slide.img}
                alt={slide.title}
                className="showcase-image"
            />

            <h2>{slide.title}</h2>
            <p>{slide.text}</p>

            <div className="showcase-dots">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        className={i === index ? "showcase-dot active" : "showcase-dot"}
                        onClick={() => setIndex(i)}
                        aria-label={`Show slide ${i + 1}`}
                    />
                ))}
            </div>

        </aside>
    );
}

export default ShowcasePanel;