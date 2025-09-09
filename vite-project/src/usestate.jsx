
import React, {useState} from 'react'

function UseState(){
    const [name,setName]=useState()
    const [age,setAge]=useState(0)

    const updateName=()=>{
        setName("Vikas")
    }
    const IncrementAge=()=>{
        setAge(age+1)
    }
    const DecrementAge=()=>{
        setAge(age-1)
    }
    return(
        <>
        <div>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button>
        </div>
        <div>
            <p>Age: {age}</p>
            <button onClick={IncrementAge}>Increment</button>
            <button onClick={DecrementAge}>Decrement</button>
        </div>
        </>
    )
}
export default UseState