import { useState } from "react"

export default function Country({obj, visitedCountryHandler}) {

    const [visited, setVisited] = useState(false)
    const {name, flags, capital, population} = obj


    const visitHandle = ()=>{
        setVisited(!visited)
        visitedCountryHandler(obj)
    }

   
  return (
    <div>

        
        
        <div className={visited ? 'bg-gray-700 border-amber-50 border-2' : "" }> 
            <img src={flags.flags.png} alt="" />
            <h3>Name: {name.common} </h3>
            <p>Capital:  {capital.capital[0]}</p>
            {population.population > 100000 ?<button className="bg-red-500 text-white"> Danger </button> : <button className="bg-green-500 text-white">Safe</button>}


           <button onClick={visitHandle} className={`border-2 text-white border-amber-50 ${visited ? 'bg-green-500' : 'bg-black'} rounded-xl p-1`}>
            {
                visited ? "Visited" : "Not Visited"
            }
           </button> 
            
        </div>
    </div>
  )
}
