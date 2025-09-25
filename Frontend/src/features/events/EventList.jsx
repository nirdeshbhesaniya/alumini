import EventCard from "./EventCard";

export default function EventList({ events, onRegister, onFund }) {
    return (
        <div>
            {events.length === 0 ? <p>No events yet</p> : events.map((event) => <EventCard key={event.id} event={event} onRegister={onRegister} onFund={onFund} />)}
        </div>
    );
}