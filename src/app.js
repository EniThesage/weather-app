let weather = {
  paris: {
    temp: 19.7,
    humidity: 80,
  },
  tokyo: {
    temp: 17.3,
    humidity: 50,
  },
  lisbon: {
    temp: 30.2,
    humidity: 20,
  },
  "san francisco": {
    temp: 20.9,
    humidity: 100,
  },
  oslo: {
    temp: -5,
    humidity: 20,
  },
};

// write your code here
let firstName = prompt("Enter first name");
let city = prompt(`Welcome ${firstName}, enter a city`);
city = city.trim().toLowerCase();
city = city.replace("san-francisco", "san francisco");
weather.paris.temp = Math.round(weather.paris.temp);
weather.tokyo.temp = Math.round(weather.tokyo.temp);
weather.lisbon.temp = Math.round(weather.lisbon.temp);
weather["san francisco"].temp = Math.round(weather["san francisco"].temp);
weather.oslo.temp = Math.round(weather.oslo.temp);

if (city === "paris") {
  alert(
    `It is currently ${weather.paris.temp}°C (66.2°F) in ${city} with a humidity of ${weather.paris.humidity}.`
  );
} else if (city === "tokyo") {
  alert(
    `It is currently ${weather.tokyo.temp}°C (62.6°F) in ${city} with a humidity of ${weather.tokyo.humidity}.`
  );
} else if (city === "lisbon") {
  alert(
    `It is currently ${weather.lisbon.temp}°C (86°F) in ${city} with a humidity of ${weather.lisbon.humidity}.`
  );
} else if (city === "san francisco") {
  alert(
    `It is currently ${weather["san francisco"].temp}°C (69.8°F) in ${city} with a humidity of ${weather["san francisco"].humidity}.`
  );
} else if (city === "oslo") {
  alert(
    `It is currently ${weather["oslo"].temp}°C (69.8°F) in ${city} with a humidity of ${weather["oslo"].humidity}.`
  );
} else {
  alert(
    `Sorry, we don't know the weather for this city, try going to https://www.google.com/search?q=weather+${city}`
  );
}
