import useUpload from '../hooks/useUpload';
import UploadForm from '../components/media/UploadForm';
import AssetItem from '../components/media/AssetItem';
import Alert from '../components/common/Alert';

export default function MediaPage() {
    const { assets, uploading, error, upload } = useUpload();

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold">Media (File Storage + CDN)</h2>
            <UploadForm onUpload={upload} uploading={uploading} />
            <Alert message={error} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {assets.map((a) => (
                    <AssetItem key={a.filename} asset={a} />
                ))}
                {assets.length === 0 && (
                    <p className="text-slate-400">Belum ada file diunggah pada sesi ini.</p>
                )}
            </div>
        </section>
    );
}