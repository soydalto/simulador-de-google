document.querySelector('.form__microphone-icon').addEventListener("click",voiceSearchNowModalOpen);
document.querySelector(".voice-search__close-modal").addEventListener("click",voiceSearchNowModalClose);
document.querySelector(".voice-search__microphone-border").addEventListener("click",voiceRecognition)


const voiceSearchNow = document.querySelector(".voice-search");
let microAceptado = false;

const voiceSearchNowModalOpen = ()=>{
	voiceSearchNow.style.display = "flex";
	voiceSearchNow.style.animation = "aparecer 0.5s forwards";
	voiceRecognition();
}


const voiceSearchNowModalClose = () =>{
	voiceSearchNow.style.animation = "desaparecer 0.25s forwards";
	setTimeout(()=>{
	    voiceSearchNow.style.display = "none";
	},250)
}

const voiceRecognition = () =>{
	if (microAceptado == false) {
	window.SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
	if (!'SpeechRecognition' in window) {
		alert("que pena, no podes usar la API")
}  
	}
	document.querySelector(".voice-search__result-text").innerHTML = "Habla ahora";
    let recognition = new window.SpeechRecognition();

    recognition.onresult = (event) => {
    let voiceText = event.results[0][0].transcript;
    document.querySelector(".voice-search__result-text").innerHTML = voiceText;
    recognition.stop();
    setTimeout(()=>{
    window.open("https://google.com/search?q="+voiceText);
    },1800)
}
    recognition.start();
}

