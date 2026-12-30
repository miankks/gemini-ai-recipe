import globe from '../assets/globe.png'
// import '../App.css'

const Header = () => {
  return (
    <div className="header">
        <img src={globe} alt="globe" />
        <h1>My travel journal</h1>
    </div>
  )
}

export default Header