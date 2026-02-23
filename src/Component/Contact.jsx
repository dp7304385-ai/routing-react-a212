import React from 'react'
import { useSearchParams } from 'react-router-dom'

function Contact() {

  const[searchParams, setsearchParams]=useSearchParams();
  return (
    <div>
      {/* http://localhost:5173/contact?name=abs&phoneNo=7304385468 */}
      <p> Name:{searchParams.get("name")}</p>
       <p> Phone No:{searchParams.get("phoneNo")}</p>

       
    </div>
  )
}

export default Contact