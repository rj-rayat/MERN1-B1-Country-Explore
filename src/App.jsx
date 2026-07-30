import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/countries'

const promiseData = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json())

function App() {

  return (
    <>
      <section id="center">
      <Suspense fallback={<h3>Loading...</h3>}>
           <Countries promiseData={promiseData}></Countries>
      </Suspense>
     
      </section>

      <div className="ticks"></div>

     
    </>
  )
}

export default App
