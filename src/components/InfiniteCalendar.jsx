import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import Month from './Month'
import JournalViewer from './JournalViewer'
import { addMonths, startOfMonth, monthKey } from '../utils/date'

const BUFFER = 15 // number of months rendered at a time
const CENTER = Math.floor(BUFFER/2)

export default function InfiniteCalendar({ entries, startOnMonday=false }){
  const viewportRef = useRef()
  const [center, setCenter] = useState(()=> startOfMonth(new Date()))
  const [months, setMonths] = useState(()=> {
    const arr=[]; for(let i=-CENTER;i<=CENTER;i++) arr.push(addMonths(center,i)); return arr
  })
  const [headerMonth, setHeaderMonth] = useState(center)
  const [animKey, setAnimKey] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [viewerIndex, setViewerIndex] = useState(0)

  const sorted = useMemo(()=> entries.slice().sort((a,b)=> a.dateObj - b.dateObj), [entries])

  useEffect(()=>{
    const arr=[]; for(let i=-CENTER;i<=CENTER;i++) arr.push(addMonths(center,i)); setMonths(arr)
  },[center])

  // Which month is most visible -> header
  useEffect(()=>{
    const root = viewportRef.current
    const io = new IntersectionObserver((obs)=>{
      const best = obs.map(o=>{
        const area = o.intersectionRect.width * o.intersectionRect.height
        return { area, mk: o.target.dataset.month }
      }).reduce((a,b)=> a.area > b.area ? a : b, {area:0,mk:''})
      if(!best.mk) return
      const [y,m] = best.mk.split('-').map(Number)
      const d = new Date(y,m,1)
      const same = d.getFullYear()===headerMonth.getFullYear() && d.getMonth()===headerMonth.getMonth()
      if(!same){ setAnimKey(k=>k+1); setHeaderMonth(d) }
    },{ root, threshold: Array.from({length:21},(_,i)=> i/20) })
    const nodes = root.querySelectorAll('.month')
    nodes.forEach(n=> io.observe(n))
    return ()=> io.disconnect()
  },[months, headerMonth])

  // Virtualize while scrolling to keep memory stable
  useEffect(()=>{
    const root = viewportRef.current
    if(!root) return
    let ticking = false
    function onScroll(){
      if(ticking) return; ticking = true
      requestAnimationFrame(()=>{
        const children = root.querySelectorAll('.month')
        if(!children.length){ ticking=false; return }
        const first = children[0].getBoundingClientRect()
        const last  = children[children.length-1].getBoundingClientRect()
        const vh = root.getBoundingClientRect().height

        if(first.top > vh*0.6) setCenter(prev => addMonths(prev, -CENTER))
        else if(last.bottom < vh*0.4) setCenter(prev => addMonths(prev, CENTER))

        ticking=false
      })
    }
    root.addEventListener('scroll', onScroll, {passive:true})
    return ()=> root.removeEventListener('scroll', onScroll)
  },[])

  // Keyboard nav (bonus)
  useEffect(()=>{
    function onKey(e){
      if(e.key==='PageDown' || e.key==='ArrowDown') setCenter(c=> addMonths(c, 1))
      if(e.key==='PageUp'   || e.key==='ArrowUp')   setCenter(c=> addMonths(c,-1))
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [])

  const openViewerAt = useCallback((entryId)=>{
    const idx = sorted.findIndex(e=> e.id === entryId)
    if(idx>=0){ setViewerIndex(idx); setViewerOpen(true) }
  },[sorted])

  return (
    <div className="h-screen flex flex-col">
      {/* Sticky animated header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">Calendar</div>
            <div className="text-lg header-month-wrap">
              <AnimatedHeader key={animKey} month={headerMonth} />
            </div>
          </div>
          <div className="text-xs text-slate-500">{new Date().toLocaleDateString()}</div>
        </div>
      </header>

      {/* Filter bar */}
      <div className="border-b bg-white">
        <FilterHelp />
      </div>

      {/* Scrollable viewport */}
      <main ref={viewportRef} className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-3">
          {months.map(m => (
            <Month key={monthKey(m)} monthStart={m} journalEntries={sorted} onEntryClick={openViewerAt} startOnMonday={startOnMonday} />
          ))}
          <div className="h-16" />
        </div>
      </main>

      {viewerOpen && <JournalViewer entries={sorted} startIndex={viewerIndex} onClose={()=>setViewerOpen(false)} />}
    </div>
  )
}

function AnimatedHeader({ month }){
  const [stage, setStage] = React.useState('enter')
  React.useEffect(()=>{ const t = setTimeout(()=> setStage('in'), 10); return ()=> clearTimeout(t) },[month])
  return (
    <div className={`header-month ${stage}`}>
      {month.toLocaleString(undefined,{ month:'long', year:'numeric' })}
    </div>
  )
}

function FilterHelp(){
  return (
    <div className="max-w-3xl mx-auto px-4 py-2 text-xs text-slate-600">
      <span className="font-medium">Tip:</span> Scroll smoothly; header updates to the month most visible. Click a photo to open the swipable journal viewer. Use PageUp/PageDown or ↑/↓ to jump months.
    </div>
  )
}
