import { formatBytes } from '../../utils/format';

const isImage = (name) => /\.(jpe?g|png|webp)$/i.test(name);

export default function AssetItem({ asset }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            {isImage(asset.filename) ? (
                <img
                    src={asset.url}
                    alt={asset.filename}
                    className="w-full h-32 object-cover rounded-lg bg-slate-800"
                />
            ) : (
                <div className="w-full h-32 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 text-sm">
                    Dokumen
                </div>
            )}
            <a
                href={asset.url}
                target="_blank"
                rel="noreferrer"
                className="block mt-2 text-xs font-mono text-sky-400 hover:underline truncate"
            >
                {asset.url}
            </a>
            <p className="text-xs text-slate-400">{formatBytes(asset.size)}</p>
        </div>
    );
}