import { useState } from "react"

const Ternary = () => {
    const [goingOut, setGoingOut] = useState(true)

    const handleGoingOut = () => {
        setGoingOut((preValue) => {
            return !preValue 
        })
    }
  return (
    <div className="ternary">
        <h1>Ternary</h1>
        <h3>Do I feel like going out tonoight?</h3>
        <button 
            aria-label={`Current answer is ${goingOut ? 'Yes' : 'No'}. Click to change`}
            onClick={handleGoingOut}>{goingOut ? 'Yes' : 'No'}</button>
    </div>
  )
}

export default Ternary