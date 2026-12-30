import { useState } from 'react'
import pads from './pads.js'
import './SoundPads.css'
import { Pad } from './Pad.jsx'
import { Pad1 } from './Pad1.jsx'

const SoundPads = () => {
    const [myPads, setMyPads] = useState(pads)

    const toggle = (id) => {
         // map over the pads array, and if the current item 
         // has the same id as the one passed to this function
         // then flip its 'on' value
         setMyPads(prevPads => prevPads.map(item => {
            return item.id === id ? {...item, on: !item.on} : item
         }))
         
    }
    const buttonElements = myPads.map((pad) => (
        <Pad color={pad.color} key={pad.id} on={pad.on}/>
    ))

     const buttonElements1 = myPads.map((pad) => (
        <Pad1 toggle={toggle} color={pad.color} key={pad.id} on={pad.on}  id={pad.id}/>
    ))

    const allPadsToggle = () => {
            setMyPads( prevPads => 
                prevPads.map( item => ({
                    ...item,
                    on: false
                }))
            )
    }

  return (
    <main className='pad-main'>
        {/* <div className="pad-container">
            {buttonElements}
        </div> */}
        <div className="pad-container">
            {buttonElements1}
        </div>
        <div>
            <button onClick={allPadsToggle}>
                {myPads.some(pad => pad.on)
                    ? 'Turn off all pads'
                    : 'Turn on all pads'}
            </button>
        </div>
    </main>
  )
}

export default SoundPads