const Jokes = ({punchline, setup}) => {
    console.log(punchline);
    
  return (
    <div>
        <h4>{setup}</h4>
        <p>{punchline}</p>
    </div>
  )
}

export default Jokes