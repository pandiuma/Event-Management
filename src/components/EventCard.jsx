import { Link } from "react-router-dom";

export default function EventCard({ event }) {
    return (
        <Link to={`/event/${event.id}`} className="event-card">
            <img src={event.image} />
            <h3>{event.title}</h3>
            <p>{event.category}</p>
            <span>{event.date}</span>
        </Link>
    );
}