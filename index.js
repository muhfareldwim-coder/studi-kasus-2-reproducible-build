const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Studi Kasus 2 - Build Reproducible Berhasil!');
});

app.listen(PORT, () => {
    console.log(`Aplikasi berjalan di port ${PORT}`);
});
