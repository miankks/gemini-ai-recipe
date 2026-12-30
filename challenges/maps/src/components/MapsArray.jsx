
const MapsArray = () => {
    const names = ['alice', 'bob', 'charlie', 'danielle'];
    const ninjaTurtles = ['Donatello', 'Michaelangelo', 'Rafael', 'Leonardo'];
    const results = (name) => {
    //    return <p>{String(name).charAt(0).toUpperCase() + String(name).slice(1)}</p>
       return <p>{name[0].toUpperCase()+ name.slice(1)}</p>
    }
  return (
    <div>
        {names.map(name => (
            results(name)
        ))}
        <div>
            {ninjaTurtles.map(turtle => {
             return (
             <p>{turtle}</p>
            )
            })}
        </div>
    </div>
  )
}

export default MapsArray