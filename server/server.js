const FormData = require('./models/FormModel')
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = 5000;
const mongoURL = 'mongodb+srv://sandeep2171996:39qvvOookHnVRzZf@cluster0.diktwdb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(mongoURL)
.then(() => console.log('✅Connected to MongoDB Atlas'))
.catch(err => console.error('error:', err));

//post
app.post('/submit-form', async (req, res) => {
    const data = new FormData(req.body)
    await data.save()
    res.status(200).json(data, {
      message: 'form submitted'
    })
})

app.listen(PORT, () => {
  console.log(`running on PORT: ${PORT}`);
});
