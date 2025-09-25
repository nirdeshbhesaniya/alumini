export default function ConnectRequest({ alumni }) {
    const handleConnect = () => {
        alert(`Connection request sent to ${alumni.name}`);
    };

    return (
        <button
            onClick={handleConnect}
            className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
        >
            Connect
        </button>
    );
}