const recognition = new (window.SpeechRecognition || 
    window.webkitSpeechRecognition)();
recognition.lang ="en-us"


const btn = document.querySelector("#btn");
console.log(btn)
btn.addEventListener("click", ()=>{
  
    // convert text to voice

    function speak(text){

        const abc = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(abc);
    }


function handleCommands(command){
    if(command.includes("open youtube")){
        speak("opening Youtube...")
        window.open("https://www.youtube.com","_blank")
    }else if(command.includes("open facebook")){
        speak("opening Facebook...")
        window.open("https://www.facebook.com","_blank")
    }else if(command.includes("open instagram")){
        speak("opening Instagram...")
        window.open("https://www.instagram.com","_blank")
    }
    else{
        speak("search on Youtube")
    }
}
speak("Hello,how can I help you")

setTimeout(()=>{
    recognition.start()
},20000);

recognition.onresult=(event)=>{
    console.log(event)
}

});