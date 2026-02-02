const cron = require('node-cron');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const sql = require('./db');

const uploadDir = path.join(__dirname, '../wwwroot/uploads');

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

console.log("NODE CRON MEDIA STARTED...");

cron.schedule('*/2 * * * *', async () => {
    console.log("CRON RUNNING:", new Date());

    try {
        // ẢNH THẬT
        const imageUrl = 'https://picsum.photos/800/600';
        const imageName = `image_${Date.now()}.jpg`;
        const imagePath = path.join(uploadDir, imageName);

        const imageResponse = await axios({ url: imageUrl, method: 'GET', responseType: 'stream' });
        imageResponse.data.pipe(fs.createWriteStream(imagePath));

        // VIDEO THẬT
        const videoUrl = 'https://cdn.pixabay.com/video/2018/01/31/14035-254146872_large.mp4';
        const videoName = `video_${Date.now()}.mp4`;
        const videoPath = path.join(uploadDir, videoName);

        const videoResponse = await axios({ url: videoUrl, method: 'GET', responseType: 'stream' });
        videoResponse.data.pipe(fs.createWriteStream(videoPath));

        // INSERT SQL SERVER
        const pool = await sql;

        await pool.request()
            .input('FileName', imageName)
            .input('FilePath', `/uploads/${imageName}`)
            .input('FileType', 'image')
            .query(`INSERT INTO MediaFiles (FileName, FilePath, FileType) VALUES (@FileName, @FilePath, @FileType)`);

        await pool.request()
            .input('FileName', videoName)
            .input('FilePath', `/uploads/${videoName}`)
            .input('FileType', 'video')
            .query(`INSERT INTO MediaFiles (FileName, FilePath, FileType) VALUES (@FileName, @FilePath, @FileType)`);

        console.log("✅ Download + Insert thành công");

    } catch (err) {
        console.log("❌ ERROR:", err.message);
    }
});
