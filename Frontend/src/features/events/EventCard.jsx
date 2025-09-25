export default function EventCard({ event, onRegister, onFund }) {
    return (
        <div className="border p-4 rounded mb-2 shadow-sm flex justify-between items-center">
            <div>
                <h3 className="font-bold">{event.title}</h3>
                <p className="text-gray-500">{new Date(event.date).toDateString()}</p>
            </div>
            <div className="flex gap-2">
                {onRegister && <button onClick={() => onRegister(event)} className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700">Register</button>}
                {onFund && <button onClick={() => onFund(event)} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Fund</button>}
            </div>
        </div>
    );
}