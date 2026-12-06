import assetService from '../services/assetService.js';

const assetController = {
    store(req, res) {
        res.status(201).json(assetService.registerUpload(req.file));
    },
};

export default assetController;