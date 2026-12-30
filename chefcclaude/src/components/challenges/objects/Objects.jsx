import {useState} from 'react'
import './Objects.css'
import avatar from '../../assets/user.png'
import CardIcon from '../cardIcon/CardIcon'

const Objects = () => {
     const [contact, setContact] = useState({
        firstName: "Mian",
        lastName: "KKS",
        phone: "+1 (212) 555-1212",
        email: "itsmyrealname@example.com",
        isFavorite: false
    })

    const toggleFavorite = () => {
        setContact((prevValue) => {
            return {
                ...prevValue,
                isFavorite: !prevValue.isFavorite
            }
        })
    }
   
  return (
    <div className='objects'>
        <article className='card'>
            <img 
                src={avatar} 
                alt="User profile picture of John Doe" 
                className='avatar'
            />
            <div className='info'>
                <CardIcon 
                    isFavorite= {contact.isFavorite} 
                    toggleFavorite= {toggleFavorite}
                    className='favorite'
                />
                <h2>{contact.firstName} {contact.lastName}</h2>
                <p className='contact'>{contact.phone}</p>
                <p className='contact'>{contact.email}</p>
            </div>
        </article>
    </div>
  )
}

export default Objects