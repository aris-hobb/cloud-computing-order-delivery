import axiosClient from '../api/axiosClient';

const assetService = {
    upload: async (file) => {
        const form = new FormData();
        form.append('file', file);
        // Content-Type harus ditimpa: default axiosClient adalah application/json,
        // yang membuat axios mengubah FormData menjadi JSON dan file tidak terkirim.
        return (
            await axiosClient.post('/uploads', form, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 60000,
            })
        ).data;
    },
};

export default assetService;