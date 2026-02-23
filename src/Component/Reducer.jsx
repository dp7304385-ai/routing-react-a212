import React, { useReducer } from 'react'
// return state +1
function Reducer() {
    const reducer=(state,action)=>{
        switch(action.type)
        {
          case 'INC':
            return state +1
          case 'DCR':
            return state -1
          case 'RST':
            return  0
            case 'Double':
            return state*2

        }
        
    }
    const [count,dispatch]=useReducer(reducer,0)
  return (
    <div>
        <h1>Count is {count}</h1>
        <button className='btn btn-primary m-4' onClick={()=>dispatch({type:'INC'})}>Increment</button>
        <button className='btn btn-primary m-4' onClick={()=>dispatch({type:'DCR'})}>Dcrement</button>
        <button className='btn btn-primary m-4' onClick={()=>dispatch({type:'RST'})}>Reset</button>
        <button className='btn btn-primary m-4' onClick={()=>dispatch({type:'Double'})}>Double</button>
    </div>
  )
}

export default Reducer