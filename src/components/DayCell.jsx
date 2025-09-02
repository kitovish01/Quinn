import React from 'react'

export default function DayCell({ date, entries, onEntryClick }){
  return (
    <div className="bg-white day-cell p-2 text-xs leading-tight">
      <div className="flex justify-between items-start">
        <div className="text-sm font-medium text-slate-700">{date ? date.getDate() : ''}</div>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {entries.slice(0,4).map(e=> (
          <button key={e.id} onClick={()=>onEntryClick(e.id)} className="w-24 h-24 p-0 bg-transparent focus:outline-none">
            <img loading="lazy" src={e.imgUrl} alt="" className="entry-thumb" />
          </button>
        ))}
        {entries.length > 4 && <div className="text-[11px] text-slate-400 w-full text-center">+{entries.length-4} more</div>}
      </div>
    </div>
  )
}
