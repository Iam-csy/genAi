
import express from "express";
const app=express();

import {formattedPrompt} from "./prompts/prompt.js";

import { llm } from "./config/ollama.js";


app.get('/',async  (req,res)=>{
     

    const response=await llm.invoke(formattedPrompt);
    console.log(response);
    res.send(response);
});


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});