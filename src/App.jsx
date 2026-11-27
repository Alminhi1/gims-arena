// App.jsx holds our pages. For now there is only a Home page.
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'
import { Container, Button } from 'react-bootstrap'
import { supabaseUrl, supabaseKey } from './lib/supabaseClient.js'

// TEMPORARY test: asks Supabase "are you there?" using our public key.
// We delete this test in Phase 2.
function ConnectionTest() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    async function check() {
      try {
        const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
          headers: { apikey: supabaseKey },
        })
        setStatus(res.ok ? 'ok' : 'error')
      } catch {
        setStatus('error')
      }
    }
    check()
  }, [])

  if (status === 'checking') return <p>Checking Supabase...</p>
  if (status === 'ok') return <p>Supabase connection: OK</p>
  return <p>Supabase connection: FAILED</p>
}

function Home() {
  return (
    <Container className="py-5 text-center">
      <h1>GIMS Arena</h1>
      <p>Event hub for GIMS Gujrat. Coming soon.</p>
      <Button variant="danger">Test button</Button>
      <div className="mt-4">
        <ConnectionTest />
      </div>
    </Container>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}