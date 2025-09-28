import { useState } from 'react'

const Button = (props) => {
  console.log(props)
  return (
    <button onClick={props.setValue}>{props.name}</button>
  )
}

const Statistics = (props) => {
  console.log(props)
  if (props.total === 0) {
    return (
      <p>No feedback given</p>
    ) 
  }
    return (
      <>
        <h2>Statistics</h2>
        <table>
          <StatisticLine name="Good" value={props.good} />
          <StatisticLine name="Neutral" value={props.neutral} />
          <StatisticLine name="Bad" value={props.bad} />
          <StatisticLine name="All" value={props.total} />
          <StatisticLine name="Average" value={props.average} />
          <StatisticLine name="Positive" value={props.positive} symbol="%"/>
        </table>
      </>
    )
      
}

const StatisticLine = (props) => {
  console.log(props)
  return (
    <tr>
      <td>{props.name}</td>
      <td>{props.value}{props.symbol}</td>
    </tr>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)
  const [positive, setPositive] = useState(0)

  const addGood = () => {
    console.log("good", good)
    setGood(good + 1)
    console.log("total", total)
    setTotal(total + 1)
    console.log("average", average)
    const updatedGood = good + 1
    const updatedTotal = total + 1
    setAverage((updatedGood - bad)/updatedTotal)
    setPositive((updatedGood/updatedTotal)*100)
  }

  const addNeutral = () => {
    console.log("neutral", neutral)
    setNeutral(neutral + 1)
    console.log("total", total)
    setTotal(total + 1)
    console.log("average", average)
    const updatedTotal = total + 1
    setAverage((good - bad)/updatedTotal)
    setPositive((good/updatedTotal)*100)
  }

  const addBad = () => {
    console.log("bad", bad)
    setBad(bad + 1)
    console.log("total", total)
    setTotal(total + 1)
    console.log("average", average)
    const updatedBad = bad + 1
    const updatedTotal = total + 1
    setAverage((good - updatedBad)/updatedTotal)
    setPositive((good/updatedTotal)*100)
  }

  return (
    <div>
      <h1>Give feedback</h1>
      <Button name="Good" setValue={addGood}  />
      <Button name="Neutral" setValue={addNeutral}  /> 
      <Button name="Bad" setValue={addBad}  />

      <Statistics good={good} bad={bad} neutral={neutral} total={total} average={average} positive={positive} />
    </div>
  )
}

export default App
