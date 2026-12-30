import { useState } from 'react'
import jokesData from './jokesData.js'

const ConditionalRendering = () => {
  // const [isShown, setIsShown] = useState(false)
  const [shownJoke, setShownJoke] = useState(null)
  const [unreadMessages, setUnreadMessages] = useState(['a'])

  const toggleShown = (id) => {
    // setIsShown((prevShown) => {
    //   return !prevShown
    // })
    setShownJoke(prevId => prevId === id ? null : id)
  }

  const showData = () => {
    return jokesData.map((joke, id) => (
      <div key={id}>
        <h3>{joke.setup}</h3>
        {shownJoke === id &&<p>{joke.punchline}</p>}
        <button onClick={() => toggleShown(id)}>
          {shownJoke === id ? 'Hide punchline' : 'Show punchline'}
        </button>
        <hr />
      </div>
    ))
  }

  return (
    <div>
      <h1>ConditionalRendering</h1>
      {showData()}
      <div>
          {
            unreadMessages.length > 0 ? 
            <h1>You have {unreadMessages.length} unread messages</h1> :
            <h1>You have {unreadMessages.length} unread messages</h1>
          }
        </div>
       {/* <div>
          {
            unreadMessages.length > 0 && 
            <h1>You have {unreadMessages.length} unread messages</h1>
          }
        </div>
         <div>
          {
            unreadMessages.length === 0 && 
            <h1>You have 0 unread messages</h1>
          }
        </div> */}
    </div>
  )
}

export default ConditionalRendering