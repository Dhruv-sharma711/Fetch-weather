const btn = document.querySelector("#load");
const status = document.querySelector("#status");
const cards = document.querySelector("#cards");

btn.addEventListener("click", loadWeather);

async function loadWeather(){

    status.innerText = "Loading...";
    cards.innerHTML = "";

    try{

        const urls = [

        "https://api.open-meteo.com/v1/forecast?latitude=28.57&longitude=77.32&current_weather=true",
        "https://api.open-meteo.com/v1/forecast?latitude=19.07&longitude=72.87&current_weather=true",
        "https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current_weather=true"

        ];

        const responses = await Promise.all(
            urls.map(url => fetch(url))
        );

        const data = await Promise.all(
            responses.map(r => r.json())
        );

        const cities = ["Noida", "Mumbai", "Chennai"];

        data.forEach((d, i) => {

            const temp = d.current_weather.temperature;

            const div = document.createElement("div");
            div.className = "card";

            div.innerHTML = `
                <h3>${cities[i]}</h3>
                <p>${temp} °C</p>
                <p>🌤️</p>
            `;

            cards.appendChild(div);

        });

        status.innerText = "";

    }
    catch(err){
        status.innerText = "Error loading weather";
    }
}