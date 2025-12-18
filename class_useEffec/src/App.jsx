import { useEffect, useState } from 'react'

function App() {
  const [value, setValue] = useState("No")
  // function, dependency array
  useEffect(() => {
    return () => {
      // Jo kab karwana he 
      // data.remove()
    }
  })


  // ComponentDidMount, ComponentDidUpdate, ComponentWillUnmount

  return (
    <>
      <p>{value}</p>
      <button onClick={() => setValue("Yes")}>Click Me</button>
    </>
  )
}

export default App
