const { create } = require('ipfs-http-client');

const ipfs = create({ url: 'https://ipfs.infura.io:5001/api/v0' });

const uploadToIPFS = async (req, res) => {
  try {
    const { fileBuffer } = req.body;
    const result = await ipfs.add(fileBuffer);
    res.json({ fileHash: result.path });
  } catch (error) {
    res.status(500).send('Error uploading file to IPFS');
  }
};

module.exports = { uploadToIPFS };
