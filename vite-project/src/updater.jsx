//this is to update state in objects
import React, {useState} from 'react'
function Counter(){
    const [foods, setFood]=useState(["Pizza","Burger","KFC","Biryani"])
    const foodAdder=(event)=>{
        const cur=document.querySelector("#foodInput")
        setFood([...foods,cur.value])
        cur.value=""
    }
    const foodRemover=(index)=>{
        setFood(foods.filter((element,i)=> index !== i))
    }
    return(
        <div>
        <h1>Food items</h1>
        <ul>
            {foods.map((food,index)=>(<li key={index} onClick={()=>foodRemover(index)}>{food}</li>))}
        </ul>
        <input id="foodInput" type="text" placeholder='Enter food'  />
        <button onClick={foodAdder}>Add</button>
        </div>
    )
}
export default Counter