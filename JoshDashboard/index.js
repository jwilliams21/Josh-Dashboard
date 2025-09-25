//Background Image
const backgroundImages = [
    "./background-images/barack-obama.jpg",
    "./background-images/jesse-owens.jpg",
    "./background-images/kobe-bryant.jpg",
    "./background-images/lakers.jpg",
    "./background-images/florida-gators.jpg",
    "./background-images/tim-tebow-percy-harvin.jpg",
    "./background-images/tie-fighters.jpg",
    "./background-images/black-panther.jpg",
    "./background-images/carter-mcgrady.jpg"
]

const randomNumber = ( Math.floor(Math.random() * 9) );
document.getElementById("info").style.backgroundImage = `url(${backgroundImages[randomNumber]})`;



// Quotes
async function fetchQuote() {
    try{
        const res = await fetch("http://api.quotable.io/quotes/random");
        if (!res.ok) {
            throw new Error("Error retrieving quote information")
        }
        const data = await res.json();

        document.getElementById("quote-text").textContent = `${data[0].content}`;
        document.getElementById("quote-author").textContent = `- ${data[0].author}`;
    } catch (err) {
        document.getElementById("quote-text").textContent = `Do or do not.  There is no "try".`;
        document.getElementById("quote-author").textContent = `- Yoda`;
        console.log(err)
    }
}

fetchQuote()

//Random Facts
async function fetchFacts() {
    try {
        const res = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
        if (!res.ok) {
            throw new Error("Error retrieving random fact information");
        }
        const data = await res.json();

        document.getElementById("facts-text").textContent = `${data.text}`;
    } catch (err) {
        console.log(err)
    }
}

fetchFacts()


//Stocks
async function fetchStocks() {
    try {
        const resVoo = await fetch("https://api.twelvedata.com/price?symbol=VOO&apikey=7900555776e140f48ce91bcc9a3c3e86");
        if (!resVoo.ok) {
            throw new Error("Error retrieving stock information for VOO");
        }
        const dataVoo = await resVoo.json();

        document.getElementById("stock-1").textContent = `VOO: $${Number(dataVoo.price).toFixed(2)}`;


        const resVug = await fetch("https://api.twelvedata.com/price?symbol=VUG&apikey=7900555776e140f48ce91bcc9a3c3e86");
        if (!resVug) {
            throw new Error("Error retrieving stock information for VUG");
        }
        const dataVug = await resVug.json();

        document.getElementById("stock-2").textContent = `VUG: $${Number(dataVug.price).toFixed(2)}`;
    } catch (err) {
        console.log(err);
    }
}

fetchStocks()


//News
async function fetchNews() {
    try {
        const res = await fetch("https://api.thenewsapi.com/v1/news/top?api_token=gkPTuAWnhJMjDRvyyQfJ5Z6zJ5uqwPe56QPBk0e3&locale=us");
        if (!res.ok) {
            throw new Error("Error retrieving news information");
        }
        const data = await res.json();

        //News Story 1
        document.getElementById("news-1-link").href = `${data.data[0].url}`
        document.getElementById("news-1-img").src = `${data.data[0].image_url}`
        document.getElementById("news-1-title").textContent = `${data.data[0].title}`
        document.getElementById("news-1-description").textContent = `${data.data[0].description}`

        //News Story 2
        document.getElementById("news-2-link").href = `${data.data[1].url}`
        document.getElementById("news-2-img").src = `${data.data[1].image_url}`
        document.getElementById("news-2-title").textContent = `${data.data[1].title}`
        document.getElementById("news-2-description").textContent = `${data.data[1].description}`
        
        //News Story 3
        document.getElementById("news-3-link").href = `${data.data[2].url}`
        document.getElementById("news-3-img").src = `${data.data[2].image_url}`
        document.getElementById("news-3-title").textContent = `${data.data[2].title}`
        document.getElementById("news-3-description").textContent = `${data.data[2].description}`        

    } catch (err) {
        console.log(err);
    }
}

fetchNews()


//College Football Rankings
async function fetchCollegeFootballRankings(){
    try {
        const res = await fetch("https://api.collegefootballdata.com/rankings?year=2025&seasonType=regular", {
            method: "GET",
            headers: {
                "accept": "application/json",
                "Authorization": "Bearer /1gt1H+fmkMtVTaIH/KjW3hEH2kFbY8UfU0Rzfy5hhRX1DG9yVt5/JiEdZz9Z6Xu"
            }
        })
        if (!res.ok) {
            throw new Error("Error retrieving college football ranking information");
        }
        const data = await res.json();

        //console.log(data[data.length - 1].polls.find(obj => obj["poll"] === "AP Top 25").ranks[0].school)

        for (let i = 0; i < 25; i++){
            const rank = data[data.length - 1].polls.find(obj => obj["poll"] === "AP Top 25").ranks[i].rank;
            const school = data[data.length - 1].polls.find(obj => obj["poll"] === "AP Top 25").ranks[i].school;
            const firstPlaceVotes = data[data.length - 1].polls.find(obj => obj["poll"] === "AP Top 25").ranks[i].firstPlaceVotes

            document.getElementById("football-ranks").innerHTML += `
                <div id="rank-${i}">
                    <p id="rank-${i}-info">
                        ${rank}.
                        ${school}
                        ${firstPlaceVotes > 0 ? `(${firstPlaceVotes})` : ''}
                    </p>
                </div>
            `
        }

    } catch (err) {
        console.log(err);
    }
}

fetchCollegeFootballRankings()


async function fetchWeather(){
    try {
        const res = await fetch(`http://api.weatherstack.com/current?access_key=e4671a62ec242e0c9eba2bad0629dbac&query=35.4601164,-80.7613012&units=f`);
        if(!res.ok) {
            throw new Error("Error with retrieving weather data");
        }
        const data = await res.json();

        const weatherCode = data.current.weather_code;

        const weatherCodeObj = {
            sunny: [113],
            partlyCloudy: [116],
            cloudy: [119, 122],
            rain: [143, 176, 263, 266, 293, 296, 299, 302, 305, 308, 353],
            snow: [179, 182, 185, 227, 230, 281, 284, 311],
            thunder: [200],
            fog: [248, 260]
        }


        function findWeatherKey(code){
            for(const key in weatherCodeObj){
                if (weatherCodeObj[key].includes(code)){
                    if (key == "sunny") {
                        document.getElementById("weather-icon").src = "./weather-images/sunny.png"
                    } else if (key == "partlyCloudy") {
                        document.getElementById("weather-icon").src = "./weather-images/partly-cloudy.png"
                    } else if (key == "cloudy") {
                        document.getElementById("weather-icon").src = "./weather-images/cloudy.png"
                    } else if (key == "rain") {
                        document.getElementById("weather-icon").src = "./weather-images/rain.png"
                    } else if (key == "snow") {
                        document.getElementById("weather-icon").src = "./weather-images/snow.png"
                    } else if (key == "thunder") {
                        document.getElementById("weather-icon").src = "./weather-images/thunder.png"
                    } else if (key == "fog") {
                        document.getElementById("weather-icon").src = "./weather-images/fog.png"
                    } else {
                        document.getElementById("weather-icon").src = "./weather-images/sunny.png"
                        console.log("The weather code is not in the weatherCodeObj")
                    }
                } 
            }
        }

        findWeatherKey(weatherCode)

        document.getElementById("weather-temp").textContent = `${data.current.temperature}\u00B0F`;
        document.getElementById("weather-desc").textContent = data.current.weather_descriptions;
        document.getElementById("weather-location").textContent = `${data.location.name}, ${data.location.region}`;
    } catch (err) {
        console.log(err)

        document.getElementById("weather-icon").src = "./weather-images/partly-cloudy.png"
        document.getElementById("weather-temp").textContent = "80\u00B0F";
        document.getElementById("weather-desc").textContent = "Partly Cloudy";
        document.getElementById("weather-location").textContent = `Davidson, North Carolina`;
    }
}

fetchWeather()

//Date & Time
//Date
const currentDate = new Date();
const daysOfWeek = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
const monthStr = ['Jan', 'Feb', 'Mar', 'April', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
const dayOfWeek = daysOfWeek[currentDate.getDay()];
const day = currentDate.getDate();
const month = monthStr[currentDate.getMonth()];
const year = currentDate.getFullYear();

document.getElementById("date").textContent = `${dayOfWeek}, ${month} ${day}, ${year}`;

//Time
function getCurrentTime() {
    const time = new Date()
    document.getElementById("time").textContent = time.toLocaleTimeString("en-us", {timeStyle: "medium"})
}

setInterval(getCurrentTime, 1000)