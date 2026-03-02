const Header = ({course}: { course: string }) => {
  return <h1>{course}</h1>
}

const Exercises = ({name, exercises}: {name: string, exercises: string}) => {
  return <p>{name} {exercises}</p>
}

const Content = ({part1, exercises1, part2, exercises2, part3, exercises3 }: {
  part1: string, 
  exercises1: number, 
  part2: string, 
  exercises2: number, 
  part3: string, 
  exercises3: number
}) => {
  return (
    <div>
      <Part name={part1} exercises={exercises1} />
      <Part name={part2} exercises={exercises2} />
      <Part name={part3} exercises={exercises3} />
    </div>
  )
}

const total = ({exercises1, exercises2, exercises3}: {exercises1: number, exercises2: number, exercises3: number}) => {
  return <p>Number of exercises {exercises1 + exercises2 + exercises3}</p>
}


const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <h1>{course}</h1>
      <p>
        {part1} {exercises1}
      </p>
      <p>
        {part2} {exercises2}
      </p>
      <p>
        {part3} {exercises3}
      </p>
      <p>Number of exercises {exercises1 + exercises2 + exercises3}</p>
    </div>
  )
}

export default App