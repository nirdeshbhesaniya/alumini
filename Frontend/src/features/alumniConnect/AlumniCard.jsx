import ConnectRequest from "./ConnectRequest";

export default function AlumniCard({ alumni }) {
    return (
        <div className="border p-4 rounded mb-2 flex justify-between items-center">
            <div>
                <h3 className="font-bold">{alumni.name}</h3>
                <p className="text-gray-500">{alumni.company} | Batch {alumni.batch}</p>
            </div>
            <ConnectRequest alumni={alumni} />
        </div>
    );
}