const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect('mongodb+srv://duttaanwesha941_db_user:ANWESHA@cluster0.aiyya4j.mongodb.net/?appName=Cluster0')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Connection Error:', err));

// ✅ Multer setup (for file upload)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // store in uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique name
  }
});

const upload = multer({ storage: storage });

// ✅ Basic route
app.get('/', (req, res) => {
  res.send('Hello from MongoDB + Express!');
});

// ✅ File upload route (ADD THIS BELOW THE ABOVE ROUTE)
app.post('/upload', upload.single('file'), (req, res) => {
  console.log(req.file); // shows file info in terminal
  res.json({
    message: '✅ File uploaded successfully!',
    filename: req.file.filename,
    path: req.file.path
  });
});

// ✅ Make uploads folder accessible
app.use('/uploads', express.static('uploads'));

// ✅ Start server
app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
