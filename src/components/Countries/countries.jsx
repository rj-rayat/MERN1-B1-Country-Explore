import { use, useState } from "react"
import Country from "./country"

export default function Countries({promiseData}) {
  const [visitedCount, setVisitedCount] = useState([])
  const countriesData = use(promiseData)
  const countries = countriesData.countries

 
const visitedCountryHandler = (country)=>{

  const newVisitedCountry = [...visitedCount, country]
  setVisitedCount(newVisitedCountry)
}

  return (
    <div >
     
      countries {countries.length} <p>total visited countries:  {visitedCount.length} </p>
      <div className="grid grid-cols-3 gap-5 max-w-7xl mx-auto mt-20 px-20">
          {
        countries.map((single, index) => <Country key={index} obj={single} visitedCountryHandler={visitedCountryHandler} ></Country>)
      }
      </div>
      
      
    </div>
  )
}
