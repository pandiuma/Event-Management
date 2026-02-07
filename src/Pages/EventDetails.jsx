import { useParams } from "react-router-dom";

export default function EventDetails() {
    const { id } = useParams();

    const handleRSVP = (e) => {
        e.preventDefault();
        alert("🎉 RSVP Confirmed!");
    };

    return (
        <div className="container">
            <h2>Event #{id}</h2>

            <form className="rsvp-form" onSubmit={handleRSVP}>
                <input placeholder="Your Name" required />
                <input placeholder="Email" required />
                <button type="submit">RSVP</button>
            </form>
        </div>
    );
}