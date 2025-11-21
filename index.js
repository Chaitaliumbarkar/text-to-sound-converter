let text = document.getElementById("text");
let btn = document.getElementById("convertBtn");
let error = document.querySelector(".error-msg");

btn.onclick = function () {

    let input = text.value.trim();
    let speech = window.speechSynthesis;

    // if no text
    if (input === "") {
        error.innerText = "Enter some text!";
        return;
    }

    // if already speaking
    if (speech.speaking) {
        error.innerText = "Already speaking!";
        return;
    }

    error.innerText = "";

    // create speech
    let talk = new SpeechSynthesisUtterance(input);

    // button text while playing
    btn.innerText = "Sound is Playing...";

    // after speech ends
    talk.onend = function () {
        btn.innerText = "Play Converted Sound";
    };

    // start speaking
    speech.speak(talk);
}
