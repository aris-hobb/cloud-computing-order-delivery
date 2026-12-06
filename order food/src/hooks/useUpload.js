import { useState } from 'react';
import assetService from '../services/assetService';

export default function useUpload() {
    const [assets, setAssets] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const upload = async (file) => {
        setUploading(true);
        try {
            const created = await assetService.upload(file);
            setAssets((prev) => [created, ...prev]);
            setError('');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Gagal mengunggah file.');
        } finally {
            setUploading(false);
        }
    };

    return { assets, uploading, error, upload };
}