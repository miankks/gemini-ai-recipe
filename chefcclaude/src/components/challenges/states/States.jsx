import {useState} from 'react'
import './states.css'

const States = () => {
    let [count, setCount] = useState(0)
    
    const handleYes = () => {
        setCount((prevCount) => {
            return prevCount +1
        }, [])
    }
     const handleNo = () => {
        setCount((prevCount) => {
            return prevCount - 1
        }, [])
    }

  return (
    <main className='container'>
        <h1>How many will Bob say state in this section.</h1>
        <div className='counter'>
            <button className='minus' onClick={handleNo}>-</button>
            <h2 className='count'>{count}</h2>
            <button className='minus' onClick={handleYes}>+</button>
        </div>
    </main>
  )
}

export default States