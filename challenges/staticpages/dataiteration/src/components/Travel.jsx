import marker from '../assets/marker.png'


const Travel = (props) => {
  return (
    <div>
          <article className='journal-entry'>
                  <div className='main-image-container'>
                    <img className='main-image' src={props.img.src} alt={props.img.alt} />
                  </div>
                  <div className='info-container'>
                    <img className='marker' src={marker} alt="Map marker icon" />
                    <span className='country'>{props.country}</span>
                    <a href={props.googleMapsLink}>View on Google Maps</a>  
                    <h2 className='entry-title'>{props.title}</h2>
                    <p className='trip-date'>{props.dates}</p>
                    <p>{props.text}</p>
                  </div>
                </article>
    </div>
  )
}

export default Travel


// const Travel = (props) => {
//   return (
//     <div>
//           <article className='journal-entry'>
//                   <div className='main-image-container'>
//                     <img className='main-image' src={props.data.img.src} alt={props.data.img.alt} />
//                   </div>
//                   <div className='info-container'>
//                     <img className='marker' src={marker} alt="Map marker icon" />
//                     <span className='country'>{props.data.country}</span>
//                     <a href={props.data.googleMapsLink}>View on Google Maps</a>  
//                     <h2 className='entry-title'>{props.data.title}</h2>
//                     <p className='trip-date'>{props.data.dates}</p>
//                     <p>{props.data.text}</p>
//                   </div>
//                 </article>
//     </div>
//   )
// }
