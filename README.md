# Weather App

This is a simple weather application built using Node.js and Express. It fetches weather data for a given city using the OpenWeatherMap API.

## Features

- Get current weather information for any city.
- Health check endpoint to ensure the service is running.

## Prerequisites

- Node.js installed on your system.
- An API key from [OpenWeatherMap](https://openweathermap.org/).

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/TanyaGupta0621/tanya_weatherapp.git
   ```
2. Navigate to the project directory:
   ```bash
   cd tanya_weatherapp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   ```env
   api_key=YOUR_API_KEY
   ```

## Usage

1. Start the server:
   ```bash
   node server.js
   ```
2. Access the following endpoints:

   - **Get Weather Data**: `GET /weather/:city`
     - Replace `:city` with the name of the city you want the weather for.
     - Example: `http://localhost:5000/weather/London`

   - **Health Check**: `GET /health`
     - Example: `http://localhost:5000/health`

## Example Response

### Weather Endpoint

Request:
```
GET /weather/London
```

Response:
```json
{
  "temperature": 15,
  "description": "clear sky"
}
```

### Health Check Endpoint

Request:
```
GET /health
```

Response:
```json
{
  "status": "OK",
  "message": "Service is running fine 💚"
}
```

## License

This project is licensed under the MIT License.