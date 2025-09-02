import React, { useEffect, useState } from 'react'
import { useSwipeable } from 'react-swipeable'

export default function JournalViewer({ entries, startIndex=0, onClose }){
  const [i,setI] = useState(startIndex)
  useEffect(()=> setI(startIndex),[startIndex])
  useEffect(()=>{
    const onKey = (e)=>{
      if(e.key==='Escape') onClose()
      if(e.key==='ArrowLeft') setI(v=> Math.max(0, v-1))
      if(e.key==='ArrowRight') setI(v=> Math.min(entries.length-1, v+1))
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[entries.length, onClose])

  const handlers = useSwipeable({
    onSwipedLeft: () => setI(v=> Math.min(entries.length-1, v+1)),
    onSwipedRight: () => setI(v=> Math.max(0, v-1)),
    trackMouse: true, preventDefaultTouchmoveEvent: true
  })

  const e = entries[i]
  if(!e) return null
  return (
    <div {...handlers} className="modal-backdrop p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl" onClick={ev=>ev.stopPropagation()}>
        <div className="flex items-center justify-between p-3 border-b">
          <button onClick={onClose} className="text-sm text-slate-600">Close</button>
          <div className="text-sm text-slate-700 font-medium">{new Date(e.dateObj).toLocaleDateString()}</div>
          <div className="text-sm text-slate-600">{i+1}/{entries.length}</div>
        </div>
        <div className="p-4">
          <img src={e.imgUrl} alt="" className="w-full h-auto max-h-[320px] object-cover rounded-xl" />
          <div className="mt-3">
            <div className="text-sm font-semibold">{e.categories?.join(', ')}</div>
            <div className="text-sm text-amber-500 mt-1">{e.rating} ★</div>
            <p className="mt-2 text-sm text-slate-700">{e.description}</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-3 border-t">
          <button onClick={()=>setI(v=> Math.max(0, v-1))} className="px-3 py-1 rounded bg-slate-100">Prev</button>
          <div className="text-xs text-slate-500">Swipe or use ← / → keys</div>
          <button onClick={()=>setI(v=> Math.min(entries.length-1, v+1))} className="px-3 py-1 rounded bg-slate-100">Next</button>
        </div>
      </div>
    </div>
  )
}
