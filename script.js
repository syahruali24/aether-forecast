// Mock weather data for San Francisco
const mockData = {
  current: {
    city: 'San Francisco',
    temp: 68,
    condition: 'Partly Cloudy',
    high: 72,
    low: 58,
    humidity: 65,
    windSpeed: 12,
    uvIndex: 6,
    visibility: 10
  },
  forecast: [
    { day: 'Monday', high: 72, low: 58, condition: 'Partly Cloudy', icon: 'cloud' },
    { day: 'Tuesday', high: 70, low: 56, condition: 'Sunny', icon: 'sun' },
    { day: 'Wednesday', high: 68, low: 55, condition: 'Cloudy', icon: 'cloud' },
    { day: 'Thursday', high: 66, low: 54, condition: 'Light Rain', icon: 'rain' },
    { day: 'Friday', high: 71, low: 57, condition: 'Partly Cloudy', icon: 'cloud' }
  ]
};

// Weather icon SVG templates
const weatherIcons = {
  sun: `<svg class="w-full h-full text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
  </svg>`,
  cloud: `<svg class="w-full h-full text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
  </svg>`,
  rain: `<svg class="w-full h-full text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 19v2m8-2v2m-4-2v2"></path>
  </svg>`
};

// Initialize the app
function init() {
  updateCurrentWeather(mockData.current);
  renderForecast(mockData.forecast);
  setupEventListeners();
}

// Update current weather display
function updateCurrentWeather(data) {
  document.getElementById('cityName').textContent = data.city;
  document.getElementById('currentTemp').textContent = data.temp;
  document.getElementById('condition').textContent = data.condition;
  document.getElementById('highTemp').textContent = `${data.high}°`;
  document.getElementById('lowTemp').textContent = `${data.low}°`;
  document.getElementById('humidity').innerHTML = `${data.humidity}<span class="text-xl text-white/70">%</span>`;
  document.getElementById('windSpeed').innerHTML = `${data.windSpeed}<span class="text-xl text-white/70">mph</span>`;
  document.getElementById('uvIndex').innerHTML = `${data.uvIndex}<span class="text-xl text-white/70"> Moderate</span>`;
  document.getElementById('visibility').innerHTML = `${data.visibility}<span class="text-xl text-white/70">mi</span>`;
  
  // Update main weather icon based on condition
  const iconType = data.condition.toLowerCase().includes('sunny') ? 'sun' : 
                   data.condition.toLowerCase().includes('rain') ? 'rain' : 'cloud';
  document.getElementById('weatherIcon').outerHTML = weatherIcons[iconType].replace('w-full h-full', 'w-full h-full');
}

// Render 5-day forecast
function renderForecast(forecast) {
  const container = document.getElementById('forecastContainer');
  container.innerHTML = '';
  
  forecast.forEach((day, index) => {
    const card = document.createElement('div');
    card.className = 'glass rounded-2xl p-6 forecast-card';
    card.style.animationDelay = `${0.4 + index * 0.1}s`;
    card.classList.add('fade-in');
    
    const iconSvg = weatherIcons[day.icon];
    
    card.innerHTML = `
      <div class="text-center">
        <p class="text-white/80 font-medium mb-4">${day.day}</p>
        <div class="w-16 h-16 mx-auto mb-4">
          ${iconSvg.replace('w-full h-full', 'w-16 h-16')}
        </div>
        <p class="text-white text-sm font-medium mb-2">${day.condition}</p>
        <div class="flex items-center justify-center gap-3">
          <span class="text-white text-2xl font-semibold">${day.high}°</span>
          <span class="text-white/60 text-xl">${day.low}°</span>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
}

// Setup event listeners
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        // In a real app, this would fetch data from an API
        // For now, we'll just update the city name
        mockData.current.city = query;
        updateCurrentWeather(mockData.current);
        searchInput.value = '';
      }
    }
  });
  
  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
}

// Initialize on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}