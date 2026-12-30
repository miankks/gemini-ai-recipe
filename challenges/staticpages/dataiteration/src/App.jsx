import Entry from "./components/Entry"
import Header from "./components/Header"
// import mountfuji from '../assets/mountfuji.jpg';
import './App.css'
import Travel from "./components/Travel"
import data from './data/data.js'

function App() {
   const renderTravelData = data.map((data, id) => {
    return (
       <Travel 
        // data = {data}
        {...data}
        key={id}
      />
   )})

   return (
    <>
      <Header />
      {renderTravelData}
      <Entry />
    </>
  )
}

export default App
