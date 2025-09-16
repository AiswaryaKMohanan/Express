const express = require('express');
const book = require('../model/book');
const Author = require('../model/author');
const Book = require('../model/book');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const imageMimeTypes = ['images/gif','images/jpg','images/png']
const upload = multer({
    upload: path.join('public',Book.coverImagebasePath),
    fileFilter:(req,file,callback)=>{
     callback(null,imageMimeTypes.includes(file.mimetype))
    }
})

router.get('/',async(req,res)=>{
    
    res.render('books/index')

});


router.get('/new',async(req,res)=>{
    
   await renderNewPage(res,new Book());
});



router.post('/',upload.single('cover'),async(req,res)=>{
    console.log('saved data entry','rendered',req.file);
  const fileName  = req.file != null ? req.file.fileName: null;
    const book = new Book({
       title:req.body.title,
       author:req.body.author,
       publishedDate:new Date(req.body.publishedDate),
       pageCount:req.body.pageCount,
       coverImage:fileName,
       description:req.body.description
    });

     try{
        console.log('saved data','rendered',book);

        const newBook = await book.save();
        res.redirect('books');

     }
     catch{
        console.log('not saved data','rendered');
        renderNewPage(res,book,true)
     }
   
})

async function renderNewPage(res,Book , hasError = false){
    try {
        const authors = await Author.find({});
        // console.log(authors);
        

        let params = {
         authors:authors,
         book:Book
        }
      
        if(hasError){params.hasError = 'Error  creating'}
        
        res.render('books/new',params)
        
    } catch (error) {
        console.log('error','rendered');
        res.render('/books',)
    }
   
}

module.exports = router