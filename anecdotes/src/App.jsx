import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const max = anecdotes.length
  const min = 0
  const emptyArray = Array(max).fill(0)

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(emptyArray)
  const [mostVoted, setMostVoted] = useState(0)

  const showAnecdote = () =>{
    const index = Math.floor(Math.random() * (max - min) + min)
    console.log("Anecdote selected index", index)
    setSelected(index)
    const mostVoted = Math.max(...votes)
    console.log("Most voted index", votes.indexOf(mostVoted))
    setMostVoted(votes.indexOf(mostVoted))
  }

  const vote = () =>{
    const votesCopy = [...votes]
    votesCopy[selected] += 1
    console.log("Anecdote selected index", selected)
    console.log("Updated votes", votesCopy)
    setVotes(votesCopy)
    const mostVoted = Math.max(...votesCopy)
    console.log("Most voted index", votesCopy.indexOf(mostVoted))
    setMostVoted(votesCopy.indexOf(mostVoted))
  }

  return (
    <div>
      <h2>Anecdote of the day</h2>
      <p>{anecdotes[selected]}</p>
      <button onClick={vote}>Vote</button>
      <button onClick={showAnecdote}>Next anecdote</button>
      
      <h2>Anecdote with most votes</h2>
      <p>{anecdotes[mostVoted]}</p>
    </div>
  )
}

export default App