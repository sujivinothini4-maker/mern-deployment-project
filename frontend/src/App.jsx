import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Connecting...')
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('https://mern-backend-2vto.onrender.com')
      .then((response) => response.text())
      .then((data) => {
        setMessage(data)
        setStatus('Connected Successfully')
      })
      .catch((error) => {
        console.error(error)
        setMessage('Backend connection failed')
        setStatus('Disconnected')
      })
  }, [])

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '100px',
      fontFamily: 'Arial'
    }}>
      <h1>MERN Deployment Project</h1>

      <h2>React Frontend</h2>

      <p>Backend Status: {status}</p>

      <p>{message}</p>
    </div>
  )
}

export default App