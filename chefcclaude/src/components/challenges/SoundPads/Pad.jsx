import { useState } from "react"

export const Pad = ({color, on}) => {
    const [onValue, setOnValue] = useState(on)
    const toggleOnValue = () => {
        setOnValue((prev) => !prev)
    }
  return (
        <button 
            style={{background: color}}
            className={onValue? 'on' : undefined}
            onClick={toggleOnValue}
        >
        </button>
  )
}
