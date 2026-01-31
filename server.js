const express = require("express");
const axios = require("axios");

 require("dotenv").config();

 const app = express();


app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.api_key}&units=metric`;

     const response = await axios.get(url);
       const weatherData = {
      temperature: response.data.main.temp,
      description: response.data.weather[0].description
    };

    res.status(200).json(weatherData);
   // res.json(response.data);
  } catch (error) {
    res.status(404).json({ message: "City not found" });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Service is running fine 💚"
  });
});



app.listen(5000, () => {
  console.log("Server running on port 5000");
});
