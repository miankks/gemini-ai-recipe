import { Contact } from './Contact';
import whisterson from '../assets/mr-whiskerson.png';
import fluffykins from '../assets/fluffykins.png';
import felix from '../assets/felix.png';
import pumpkin from '../assets/pumpkin.png';


const Entry = () => {
    return (
      <div>
        <div className='contacts'>
          <Contact name= 'Mr. Whiskerson' email = 'mr.Whiskaz@catnal.meow' phone = '(212) 555- 1234' img ={whisterson}/>     
          <Contact name= 'Mr. Fluffykins' email = 'mr.Fluffykins@catnal.meow' phone = '(212) 555- 2345' img ={fluffykins} />     
          <Contact name= 'Mr. Felix' email = 'mr.Felix@catnal.meow' phone = '(212) 555- 3456' img ={felix}/>     
          <Contact name= 'Mr. Pumpkin' email = 'mr.Pumpkin@catnal.meow' phone = '(212) 555- 4567' img ={pumpkin} />     
        </div>
      </div>
    )
}

export default Entry;


// const greetings = (hours) => {
//    let timeOfDay = hours < 12 ? 'Morning' : hours >=12 && hours < 17 ? 'Afternoon' : hours < 21 ? 'evening' : 'night';
//    return timeOfDay
// }
// const hours = new Date().getHours();
// const timeOfDay = greetings(hours);