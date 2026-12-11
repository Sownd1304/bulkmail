import { useState } from "react";
import * as XLSX from "xlsx"
import axios from "axios"
function App() {
  const[msg,setmsg]=useState("")
  const[Send,setSend]=useState("Send")
  const[emailList,setEmailList]=useState([])
  function send(){
    const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
    axios.post(`${API_URL}/sendemail`, { msg: msg, emailList: emailList })
  
   .then(function(data){
    if(data.data===true){
      alert("Email sent Successfully")
    }
    else{
      alert("Failed")
    }
   })
      setSend("Sending")
    console.log(msg)
  }
  function handleFile(e){
    const file=e.target.files[0]
    console.log(file)
    const reader=new FileReader()
    reader.onload=function(event){
        const data=event.target.result
        const workbook=XLSX.read(data,{type:'binary'})
        console.log(workbook)
        const sheetName=workbook.SheetNames[0]
        const workSheet=workbook.Sheets[sheetName]
        console.log(workSheet)
        const emailList=XLSX.utils.sheet_to_json(workSheet,{header:'A'})
        console.log(emailList)
        const totalEmail=emailList.map((item)=>{
          return item.A
        })
        console.log(totalEmail)
        setEmailList(totalEmail)

    }
    reader.readAsBinaryString(file)
  }
  return (
    <div>
   <div className="bg-blue-950 p-3">
    <h1 className="text-white text-2xl font-medium text-center">BulkMail</h1>
   </div>
   <div className="bg-blue-800 p-3">
    <h1 className="text-white text-xl font-normal text-center">We can help your business with sending multiple emails at once</h1>
   </div>
   <div className="bg-blue-600 p-3">
    <h1 className="text-white text-xl font-normal text-center">Drag and Drop</h1>
   </div>
   <div className="bg-blue-400 flex flex-col items-center px-3 py-6 gap-3">
    <textarea name="" id="" placeholder="Enter email text..." 
    value={msg} onChange={(e)=>{setmsg(e.target.value)}}
    className="border border-black w-[80%] outline-none h-[100px]"></textarea>
    
      <input type="file" className="my-4" 
      onChange={handleFile}/>
      <p>Total Emails in the file:{emailList.length}</p>
      <button className="text-white bg-blue-950 py-1 px-2 rounded-md mt-4" onClick={send}>{Send}</button>
    
   </div>
   <div className="bg-blue-300 p-16"></div>
   </div>
  );
}

export default App;
