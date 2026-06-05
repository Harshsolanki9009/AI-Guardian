function startRecognition(){

    const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

    const recognition =
    new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    // YAHAN TUMHARA NAYA CODE
    recognition.onresult = async function(event){

        const text = event.results[0][0].transcript;

        document.getElementById("speech").innerText = text;

        let severity = "🟢 LOW RISK";

        const lowerText = text.toLowerCase();

        if(
            lowerText.includes("heart attack") ||
            lowerText.includes("fire") ||
            lowerText.includes("accident") ||
            lowerText.includes("bleeding") ||
            lowerText.includes("snake bite")
        ){
            severity = "🔴 HIGH RISK";
        }
        else if(
            lowerText.includes("fever") ||
            lowerText.includes("pain")
        ){
            severity = "🟡 MEDIUM RISK";
        }

        document.getElementById("severity").innerText = severity;

        const response = await fetch("/analyze",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                text:text
            })
        });

        const data = await response.json();

        document.getElementById("result").innerText =
        data.response;
    };
}