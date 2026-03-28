const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// 確認 uploads 資料夾存在，不存在就自動建立node server.js
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// 設定圖片儲存邏輯
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // 自動加上時間戳記避免檔名重複
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// 讓 public 資料夾裡的檔案可以被瀏覽器讀取
app.use(express.static('public'));

// 處理上傳請求的 API
// 1. 先加這一行，讓瀏覽器看得到 uploads 資料夾裡的圖片
app.use('/uploads', express.static('uploads'));

// 2. 更新後的上傳處理邏輯
app.post('/upload', upload.single('myImage'), (req, res) => {
    if (req.file) {
        const fileName = req.file.filename;
        // 直接回傳一個漂亮顯示圖片的網頁
        res.send(`
            <div style="text-align: center; font-family: sans-serif; background: #0d1117; color: white; height: 100vh; padding: 50px;">
                <h2 style="color: #238636;">✔ 上傳成功！</h2>
                <p style="color: #8b949e;">檔案名稱：${fileName}</p>
                <div style="margin-top: 20px;">
                    <img src="/uploads/${fileName}" style="max-width: 80%; border: 2px solid #30363d; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
                </div>
                <br><br>
                <a href="/" style="color: #58a6ff; text-decoration: none; border: 1px solid #58a6ff; padding: 8px 16px; border-radius: 5px;">← 返回繼續上傳</a>
            </div>
        `);
    } else {
        res.status(400).send('上傳失敗');
    }
});
// 檢查這一段有沒有在最下面：
app.listen(PORT, () => {
    console.log(`🚀 網頁已啟動：http://localhost:${PORT}`);
});