import React, { useMemo } from 'react'
import DayCell from './DayCell'
import { daysInMonth } from '../utils/date'

export default function Month({ monthStart, journalEntries, onEntryClick, startOnMonday=false }){
  const firstDayIndex = (()=>{
    const d = monthStart.getDay()
    if(!startOnMonday) return d
    return (d + 6) % 7
  })()
  const total = daysInMonth(monthStart)

  const weeks = useMemo(()=>{
    const cells = []
    for(let i=0;i<firstDayIndex;i++) cells.push(null)
    for(let day=1; day<= total; day++) cells.push(new Date(monthStart.getFullYear(), monthStart.getMonth(), day))
    while(cells.length % 7 !== 0) cells.push(null)
    const arr=[]
    for(let i=0;i<cells.length;i+=7) arr.push(cells.slice(i,i+7))
    return arr
  },[firstDayIndex, total, monthStart])

  const byDate = useMemo(()=>{
    const map = {}
    journalEntries.forEach(e=>{
      const key = e.dateObj.toDateString()
      if(!map[key]) map[key]=[]
      map[key].push(e)
    })
    return map
  },[journalEntries])

  const weekdayLabels = startOnMonday ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  return (
    <section className="month my-6 bg-white rounded-xl shadow-sm p-4" data-month={`${monthStart.getFullYear()}-${monthStart.getMonth()}`}>
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="font-medium text-slate-700">{monthStart.toLocaleString(undefined,{month:'long'})} {monthStart.getFullYear()}</h3>
      </div>
      <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-sm overflow-hidden">
        {weekdayLabels.map(d=>(<div key={d} className="bg-slate-100 text-xs text-center py-1">{d}</div>))}
        {weeks.flat().map((d, idx)=>{
          const key = d ? d.toDateString() : `empty-${idx}`
          const dayEntries = d ? (byDate[d.toDateString()] || []) : []
          return <DayCell key={key} date={d} entries={dayEntries} onEntryClick={onEntryClick} />
        })}
      </div>
    </section>
  )
}
