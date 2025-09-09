import React,{useState} from 'react'
function Color(){
    const [color,setColor]=useState();
    function handler(event){
        setColor(event.target.value);
    }

    return (
        <div>
            <h1>Color Selector</h1>
            <div style={{backgroundColor:color}}>
            <p>Selected color: {color}</p>
            </div>
            <label>Select a Color</label>
            <input type="color" value={color} onChange={handler}></input>
        </div>
    )
}
export default Color