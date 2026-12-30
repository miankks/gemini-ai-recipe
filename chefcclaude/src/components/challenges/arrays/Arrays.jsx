import {useState} from 'react'
import './array.css'

export const Arrays = () => {
    const [myFavoriteThings, setMyFavoriteThings] = useState([])
    const allFavoriteThings = ["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁", 
  "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]
    const thingsElements = myFavoriteThings.map(thing => <p key={thing}>{thing}</p>)

    const addFavoriteThing = () => {
        setMyFavoriteThings((prevFavThings) =>  [
                ...prevFavThings, 
                allFavoriteThings[prevFavThings.length]
            ]
        )
    }
  return (
    <main className='array-section'>
        <button onClick={addFavoriteThing}>Add Item</button>
        <section aria-label='polite'>
            {thingsElements}
        </section>
    </main>
  )
}
