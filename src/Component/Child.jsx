import React, { useEffect } from 'react'

function Child({data}) {
    useEffect(()=>{
        console.log("Chils component",data);
        
})
  return (
    <div>Child</div>
  )
}

export default React.memo(Child)