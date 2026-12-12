'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function TestSupabase() {
  const [status, setStatus] = useState('Probando conexión...')

  useEffect(() => {
    async function test() {
      const { error } = await supabase.from('test').select('*').limit(1)
      if (error) {
        setStatus('Conectado a Supabase, pero la tabla test no existe todavía: ' + error.message)
      } else {
        setStatus('Conectado a Supabase correctamente')
      }
    }
    test()
  }, [])

  return (
    <main style={{ padding: 40 }}>
      <h1>Test Supabase</h1>
      <p>{status}</p>
    </main>
  )
}
