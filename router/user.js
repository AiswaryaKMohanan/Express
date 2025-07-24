const expres = require('express');
const router = expres.Router()
const User = require('../model/user');

router.get('/',async(req,res)=>{
    const users = await User.find();
    res.send(users);
});

router.post('/', async (req, res) => {
    try {        
        const user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
});



router.route('/:age').get(async (req,res)=>{
    console.log(req.params.age);
    const user = await User.find({age:req.params.age});
    res.status(200).send(user);
    console.log(req.params.age);
    
}).delete((req,res)=>{
    console.log(req.params.id);
    
});

router.put('/:name',(async(req,res)=>{
    console.log(req.body.email);
    const updatedUser = await User.findOneAndUpdate({name:req.params.name},{$set:{email :req.body.email}});
    res.status(200).send(updatedUser)
}))



module.exports = router