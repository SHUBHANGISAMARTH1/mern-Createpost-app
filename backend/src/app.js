const express = require("express")
const multer = require("multer")
const postModel = require("./models/postModel")
const app = express()
const cors = require("cors")
const uploadFile = require("./services/storageService")

app.use(express.json())
app.use(cors())

const upload = multer({storage:multer.memoryStorage()})

app.post("/create-post" ,upload.single("image"), async(req , res)=>{
    console.log(req.body)
    console.log(req.file)
    const result = await uploadFile(req.file.buffer)
    console.log(result)

    const post = await postModel.create({
        image : result.url,
        caption : req.body.caption
    })
    return res.status(201).json({
        measage : "Post created successfully",
        post
    })
})

app.get("/posts" ,async (req,res)=>{
    const posts =await  postModel.find()
    return res.status(201).json({message : "posts fetched successfully" ,
        posts
    })
})

module.exports = app