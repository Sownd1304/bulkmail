const express=require("express")
const app=express()
const cors=require("cors")
app.use(cors())
const mongoose=require("mongoose")
const nodemailer = require("nodemailer");
app.use(express.json())

mongoose.connect(process.env.MONGO_URL).then(()=>{console.log("Connected to DB")})
.catch(()=>{console.log("failed")})

const credentials=mongoose.model("credentials",{},"bulkmail")

app.get("/",(req,res)=>{
    res.send("Backend Running")
})

app.post("/sendemail",(req,res)=>{
    var msg=req.body.msg
    var emailList=req.body.emailList
    console.log(msg)
    credentials.find().then((data)=>{
    const transporter = nodemailer.createTransport({
  service:"gmail",
  auth: {
    user:data[0].toJSON().user,
    pass:data[0].toJSON().pass,
  },
});
new Promise(async function(resolve,reject) {
         try{
     for(i=0;i<emailList.length;i++){
        await transporter.sendMail(
    {
        from:"sowd1304@gmail.com",
        to:emailList[i],
        subject:"A msg from bulk mail",
        text:msg
    }
   
)

}
resolve("success")
   }
   catch(error){
    reject("failed")
   }
    }).then(()=>{
        res.send(true)
    }).catch(()=>{
        res.send(false)
    })
    
}).catch(()=>{
    console.log("error")
})
})
if(process.env.NODE_ENV !=="production"){
    app.listen(5000,()=>{
    console.log("Server started")
})
}
module.exports=app;

