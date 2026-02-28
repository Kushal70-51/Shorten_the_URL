import {Url} from '../models/Url.js'
import shortid from 'shortid'
export const shortUrl= async (req, res)=>{
    const longUrl=req.body.originalUrl;
    const shortCode=shortid.generate();

    const shortUrl=`http://localhost:3000/${shortCode}`;

    const newURL=  new Url({shortCode, longUrl})
    await newURL.save();

    res.render('index.ejs', {shortUrl} )
}
export const redirectUrl= async (req, res)=>{
    const shortCode=req.params.shortCode;
    const originalUrl=await Url.findOne({shortCode});
    if(originalUrl){
        res.redirect(originalUrl.longUrl)
    }else{
        res.json({
            message: "Url is Undefined"
        })
    }
}