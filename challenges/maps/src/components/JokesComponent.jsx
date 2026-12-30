import Jokes from './Jokes';
import jokes from './jokesData.js'

const JokesComponent = () => {
    const jokeELement = jokes.map((joke, index) => {
        return <Jokes punchline= {joke.punchline} setup= {joke.setup} key={index}/>
    })
  return (
    <div>
        <h1>JokesComponent</h1>
        {jokeELement}
    </div>
  )
}

export default JokesComponent
