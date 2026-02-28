import express from 'express';
import mongoose from 'mongoose';
import { shortUrl, redirectUrl } from './controllers/url.js';
const app= express();
app.use(express.urlencoded({extended: true}))
app.use(express.static('./views'));
app.set('view engine', 'ejs');
mongoose.connect(
    "mongodb+srv://varunsharma4283_db_user:NBNn6f32A3mQGFrP@cluster0.hxyurcx.mongodb.net/",
    {dbName : "FormDatabase"}
).then(()=> console.log("MongoDB connected")).catch((err)=>console.log(err))

const PORT=3000;
app.get('/',(req,res)=>{
    res.render('index.ejs', {shortUrl: null});
});

app.post('/shorten', shortUrl);
app.get('/:shortCode',redirectUrl);
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});