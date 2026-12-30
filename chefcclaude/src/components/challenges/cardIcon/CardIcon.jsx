import starFilled from "../../../assets/star-filled.png"
import starEmpty from "../../../assets/star-empty.png"

const CardIcon = (props) => {
    console.log(props.isFavorite);
    
    let starIcon = props.isFavorite? starFilled : starEmpty
    let altText =  props.isFavorite? "Filled star icon" : "empty star icon"
    let favAriaLabel =  props.isFavorite? 'Remove to favorites' : 'Add to favorites'

  return (
    <button
        onClick={props.toggleFavorite}     
        aria-pressed= {false}
        aria-label={favAriaLabel}
        className='favorite-button'
    >
        <img 
            src={starIcon} 
            alt={altText} 
            className='favorite'
        />   
     </button>

  )
}

export default CardIcon