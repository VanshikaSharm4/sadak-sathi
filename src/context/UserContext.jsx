import React, { createContext, useState } from 'react'
import run from '../gemini';
export const datacontext=createContext()

function UserContext({children}) {
let [speaking,setSpeaking]=useState(false)
let [prompt,setPrompt]=useState("listening...")
let [response,setResponse]=useState(false)

    function speak(text){
let text_speak=new SpeechSynthesisUtterance(text)
text_speak.volume=1;
text_speak.rate=1;
text_speak.pitch=1;
text_speak.lang="hi-GB"
window.speechSynthesis.speak(text_speak)
    }
async function aiResponse(prompt){
    const myPrompt = `You are sadak sathi, [if asked about road related questions from one city to another, answer in 3 lines , traffic, time to reach and roadblocks in path; if you dont know the answer make up some dummy answers] keep answers clear and concise, answer in the language user is speaking your prompt is : ${prompt}`
    let text=await run(myPrompt)
    let newText=text.split("**")&&text.split("*")&&text.replace("google","Sadak Sathi, Hungry Squad")&&text.replace("Google","Sadak Sathi, Hungry Squad")
    setPrompt(newText)
    speak(newText)
    setResponse(true)
    setTimeout(()=>{
     setSpeaking(false)
    },5000)
    
    
}
let speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
let recognition=new speechRecognition()
recognition.onstart = () => {
  console.log("🎤 Speech recognition started");
};
recognition.onerror = (e) => {
  console.error("❌ Speech recognition error:", e);
};
recognition.onresult=(e)=>{
    
let currentIndex=e.resultIndex
let transcript=e.results[currentIndex][0].transcript
setPrompt(transcript)
takeCommand(transcript.toLowerCase())
}

function takeCommand(command){
   
    if(command.includes("open") && command.includes("youtube")){
        window.open("https://www.youtube.com/","_blank")
        speak("opening Youtube")
        setResponse(true)
        setPrompt("opening Youtube...")
        setTimeout(()=>{
            setSpeaking(false)
           },5000)
    }else if(command.includes("open") && command.includes("google")){
        window.open("https://www.google.com/","_blank")
        speak("opening google")
        setResponse(true)
        setPrompt("opening google...")
        setTimeout(()=>{
            setSpeaking(false)
           },5000)
    }else if(command.includes("open") && command.includes("maps")){
        window.open("https://www.google.com/maps","_blank")
        speak("opening maps")
        setResponse(true)
        setPrompt("opening maps...")
        setTimeout(()=>{
            setSpeaking(false)
           },5000)
    }
      else if(command.includes("date")){
          let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
          speak(date)
          setResponse(true)
          setPrompt(date)
          setTimeout(()=>{
              setSpeaking(false)
             },5000)
        }
    else{
        aiResponse(command)
    }
}

   let value={
    recognition,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    response,
    setResponse,
    takeCommand
   }
  return (
    <div>
     <datacontext.Provider value={value}>
      {children}
      </datacontext.Provider>
    </div>
  )
}

export default UserContext
