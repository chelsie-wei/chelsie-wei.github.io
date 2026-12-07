import { useState } from 'react';
export default function HoverLabel({as: Tag='button', children, label, className='', ...props}) {
  const [point,setPoint]=useState(null);
  const [pinned,setPinned]=useState(false);
  const [dismissed,setDismissed]=useState(false);
  return <Tag {...props} type={Tag==='button'?'button':undefined}
    className={`hover-target ${className} ${pinned?'is-pinned':''} ${dismissed?'is-dismissed':''}`}
    aria-label={Tag==='button'?props['aria-label']:undefined}
    aria-pressed={Tag==='button'?pinned:undefined}
    onPointerEnter={()=>setDismissed(false)}
    onPointerMove={e=>{if(e.pointerType==='mouse'){const b=e.currentTarget.getBoundingClientRect();setPoint({left:e.clientX-b.left+12,top:e.clientY-b.top+12});}}}
    onPointerLeave={()=>setPinned(false)}
    onFocus={()=>{setPoint(null);setDismissed(false);}}
    onBlur={()=>setPinned(false)}
    onClick={()=>Tag==='button'&&setPinned(v=>!v)}
    onKeyDown={e=>{if(e.key==='Escape'){setPinned(false);setDismissed(true);}}}>
    {children}<span className={`hover-bubble ${point?'follows-mouse':''}`} style={point||undefined} aria-hidden="true">{label}</span>
  </Tag>;
}
