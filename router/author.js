const express = require('express');
const Author = require('../model/author');
const router = express.Router();



router.get('/',async(req,res)=>{
    let searchOptions ={}

    if(req.query.name != null || req.query.name != ''){
//  searchOptions = new RegExp(req.query.name,'i')
console.log(req.query.name);

searchOptions= new RegExp( req.query.name,'i')
    }    
    try{    

            const authors = await Author.find({name: searchOptions })
            // console.log(req.query.name,'ceate',searchOptions);
            console.log(authors,'authors');
            
            res.render('author/index',{authors:authors,searchOptions:req.query.name})
       
    }
    catch{
        console.log(req.query.name,'not found',searchOptions);
        res.render('author/index',{author:new Author()})

    }

});


router.get('/new',(req,res)=>{
    res.render('author/newAuthor',{author:new Author()})

})

router.post('/',async(req,res)=>{
    // console.log(req.body,'create');
    
    const author = new Author({name:req.body.name,email:req.body.email});

    try{
        // console.log(author);
        
     await  author.save();
     res.render('author/index',{author:{}})

    }
    catch{
        res.render('author/newAuthor',{
            errorMessage :'Can not create author'
        })
    }

})


module.exports = router