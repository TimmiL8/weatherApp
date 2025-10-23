const output = document.getElementById('output');
const autoComplete = document.getElementById('auto-completion');

async function getWeather() {
    let location = document.getElementById("location").value;
    const response = await fetch(`http://localhost:3000/api/weather?location=${location}`);
    const data = await response.json();
    console.log(data);
    if (data.error) {
        output.innerHTML = `<p style="color: red;">Помилка: ${data.error.message}</p>`;
        return;
    }

    let result = data.forecast.forecastday[0].hour.map(e =>
        `<p>hour: ${e.time.substring(11)}, temp: ${e.temp_c}°C</p>`
    ).join('');

    output.innerHTML = result;
}

async function findLocations() {
    let location = document.getElementById("location").value;
    if (location.length > 1) {
        const response = await fetch(`http://localhost:3000/api/search?location=${location}`);
        const data = await response.json();
        console.log(data);
        autoComplete.innerHTML = data.map(e => `
            <li>
                <button onclick="setValue('${e.name}')">
                    ${e.name}
                </button>
            </li>
        `).join('');


    }
}

function setValue(location) {
    let input = document.getElementById("location");
    autoComplete.innerHTML = "";
    input.value = location;
    getWeather().then();
}
