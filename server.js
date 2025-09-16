const express = require('express')
const app = express();
const expressLayout = require('express-ejs-layouts')
app.set('view engine','ejs')
const mongoose = require('mongoose');
require('dotenv').config();
app.set('views' , __dirname + '/views')
app.use(expressLayout)

app.set('layout', 'layouts/layout'); // looks for views/layouts/layput.ejs

app.use(express.json());
app.use(express.urlencoded({extended:true}))

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => console.error('MongoDB Connection Error:', err));

// app.get('/',(req,res)=>{
//     console.log('server is listening');
//     res.render('index',{text:'Aiswarya Kotharambath'})
//     // res.download('server.js')
//     // res.send('Hello world')
    
// });

const userRoute = require('./router/user');
const common = require('./router/commonroute');
const author = require('./router/author');
const books = require('./router/book');




app.use('/user',userRoute);
app.use('/author',author);
app.use('/books',books)
app.use('/',common)



app.listen(3000,(req,res)=>{
    console.log('server is listening');
    
});


