import { useState } from "react";
import EventCard from "../components/EventCard";
import CategoryFilter from "../components/CategoryFilter";
import e1 from "../assets/event1.jpg";
import e2 from "../assets/event2.jpg";
import e3 from "../assets/event3.jpg";

const events = [
    { id: 1, title: "Music Fest", category: "Music", date: "20 Oct", image: e1 },
    { id: 2, title: "Startup Meetup", category: "Business", date: "25 Oct", image: e2 },
    { id: 3, title: "React Workshop", category: "Workshop", date: "30 Oct", image: e3 },
];

export default function Home() {
    const [category, setCategory] = useState("All");

    const filtered =
        category === "All" ? events : events.filter(e => e.category === category);

    return (
        <div className="container">
            <h1>Upcoming Events</h1>
            <CategoryFilter setCategory={setCategory} />

            <div className="events-grid">
                {filtered.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}