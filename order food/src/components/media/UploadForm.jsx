import { useState } from 'react';

export default function UploadForm({ onUpload, uploading }) {
    const [file, setFile] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;
        await onUpload(file);
        setFile(null);
        e.target.reset();
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-3"
        >
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={(e) => setFile(e.target.files[0] || null)}
                className="flex-1 text-sm text-slate-300"
            />
            <button
                type="submit"
                disabled={!file || uploading}
                className="bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-slate-950 font-bold text-sm px-4 py-2 rounded-lg"
            >
                {uploading ? 'Mengunggah...' : 'Unggah'}
            </button>
        </form>
    );
}