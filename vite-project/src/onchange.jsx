

import React, {useState} from 'react'

function OnChange(){
    const [name,setName]=useState("Guest")
    const handler=(event)=>{
        setName(event.target.value)
    }
    return (
        <div>
            <input value={name} onChange={handler}/>
            <p>Name: {name}</p>
        </div>
    )
}
export default OnChange