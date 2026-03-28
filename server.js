const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. 在這裡填入你的 Cloudinary 身分證
// ==========================================
cloudinary.config({
    cloud_name: 'dq0y9lgrg', 
    api_key: '696577359221134',
    api_secret: '2fMIGAeARMGgOAXD8BSN26mmjGs'
});

// 2. 設定雲端儲存空間
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'ai-training-data', // 雲端上的資料夾名稱
        allowed_formats: ['jpg', 'png', 'jpeg'],
    },
});

const upload = multer({ storage: storage });

app.use(express.static('public'));

// 3. 上傳處理
app.post('/upload', upload.single('myImage'), (req, res) => {
    if (req.file) {
        // 這裡的 req.file.path 就是 Cloudinary 給你的永久網址！
        const imageUrl = req.file.path;
        
        console.log('AI 訓練圖片網址:', imageUrl);

        res.send(`
            <div style="text-align: center; font-family: sans-serif; background: #0d1117; color: white; height: 100vh; padding: 50px;">
                <h2 style="color: #238636;">✔ 成功存入雲端倉庫！</h2>
                <p style="color: #8b949e;">這個網址可以提供給 AI 後端使用：</p>
                <code style="background: #161b22; padding: 10px; display: block; word-break: break-all; color: #58a6ff;">${imageUrl}</code>
                <div style="margin-top: 20px;">
                    <img src="${imageUrl}" style="max-width: 80%; border: 2px solid #30363d; border-radius: 8px;">
                </div>
                <br>
                <a href="/" style="color: #58a6ff; text-decoration: none;">← 返回上傳下一張</a>
            </div>
        `);
    } else {
        res.status(400).send('上傳失敗');
    }
});

app.listen(PORT, () => {
    console.log(`🚀 AI 收集系統已啟動：http://localhost:${PORT}`);
});