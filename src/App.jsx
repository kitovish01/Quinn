import React, { useEffect, useState } from 'react'
import InfiniteCalendar from './components/InfiniteCalendar'
import seed from './data/journal.json'

export default function App(){
  const [entries, setEntries] = useState([])

  // Replace with Notion fetch if desired (see README)
  useEffect(()=>{
    const parsed = seed.map((e, idx)=>{
      const [dd, mm, yyyy] = e.date.includes('/') ? e.date.split('/').map(s=> parseInt(s,10)) : [0,0,0]
      const d = new Date(yyyy, (mm||1)-1, dd||1)
      return { ...e, dateObj: d, id: idx }
    })
    setEntries(parsed)
  }, [])

  return <InfiniteCalendar entries={entries} startOnMonday={false} />
}
