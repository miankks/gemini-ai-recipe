import { MdEmail, MdLocalPhone } from "react-icons/md";

export const Contact = ({name, email, phone, img}) => {
  return (
     <article className='contact-card'>
            <img src={img} alt="Cat1" />
            <h3>{name}</h3>
            <div className='info-group'>
                <MdLocalPhone className='image'/>
              <p>{phone}</p>
            </div>
            <div className='info-group'>
              <MdEmail className='image'/>
              <p>{email}</p>
            </div>
          </article>
  )
}
