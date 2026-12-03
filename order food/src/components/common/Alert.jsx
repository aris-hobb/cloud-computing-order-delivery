export default function Alert({ message }) {
    if (!message) return null;
    return <p className="text-red-400 mb-3">{message}</p>;
}