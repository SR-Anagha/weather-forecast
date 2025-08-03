const cityCoords = {
  Paris: { lat: 48.8566, lon: 2.3522 },
  London: { lat: 51.5074, lon: -0.1278 },
  Berlin: { lat: 52.52, lon: 13.4050 },
  Rome: { lat: 41.9028, lon: 12.4964 },
  Madrid: { lat: 40.4168, lon: -3.7038 }
};

function toggleTheme() {
  document.body.classList.toggle('light');
}

async function getForecast() {
  const city = document.getElementById('citySelect').value;
  const coords = cityCoords[city];
  const spinner = document.getElementById('loading');
  const forecastEl = document.getElementById('forecast');

  forecastEl.innerHTML = '';
  spinner.classList.remove('hidden');

  const url = `https://www.7timer.info/bin/api.pl?lon=${coords.lon}&lat=${coords.lat}&product=civillight&output=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();

    spinner.classList.add('hidden');

    data.dataseries.slice(0, 7).forEach(day => {
      const date = new Date(
        day.date.toString().replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3')
      );
      const formattedDate = date.toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric'
      });
      const icon = `https://www.7timer.info/img/misc/${day.weather}.png`;

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h4>${formattedDate}</h4>
        <img src="${icon}" alt="${day.weather}" />
        <p>${day.weather.toUpperCase()}</p>
        <p>High: ${day.temp2m.max}°C</p>
        <p>Low: ${day.temp2m.min}°C</p>
      `;
      forecastEl.appendChild(card);
    });
  } catch (error) {
    spinner.classList.add('hidden');
    forecastEl.innerHTML = `<p style="color:red">⚠️ Failed to load forecast.</p>`;
    console.error(error);
  }
}
