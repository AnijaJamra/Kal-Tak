export const fetchWeather = async (city) => {
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=9dffe6cdf0424ea287690457251404&q=${city}&aqi=yes`)
  
       const data = await response.json()
       return data

}


