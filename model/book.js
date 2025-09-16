const mongoose = require('mongoose')
const coverImagebasePath  = 'uploads/bookCover'


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
      },
      publishedDate: {
        type: Date,
        required: true,
      },
      pageCount :{
       type :Number,
       required:true 
      },
      createdAt: {
        type: Date,
        required: true,
        default:Date.now
      }, 
      coverImage: {
        type: String,
        required: true,
      },
      author: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref:'Author'
      },
      description: {
        type: String,
        required: true,
      },
})


module.exports = mongoose.model('Book',bookSchema)
module.exports.coverImagebasePath= coverImagebasePath
