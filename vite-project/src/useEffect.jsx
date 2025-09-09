import React, { useState, useEffect } from 'react';

function UseEffect() {
const [height,setHeight]=useState(window.innerHeight);
const [width,setWidth]=useState(window.innerWidth);

useEffect(()=>{
    window.addEventListener("resize",handler);
    console.log("ADDED AN EVENT LISTNER")

    return ()=>{
        window.removeEventListener("resize",handler);
        console.log("REMOVE EVENT LISTNER")
    }

},[])

const handler=()=>{
    setHeight(window.innerHeight);
    setWidth(window.innerWidth);
}



return (
    <>

    <h1>Height: {height}</h1>
    <h2>Width: {width}</h2>
    </>
)

}

export default UseEffect;



    // return (
    //     <div>
    //         <h1>Count: {count}</h1>
    //         <button onClick={() => setCount(count + 1)}>Increment</button>
    //         <button onClick={() => setCount(count - 1)}>Decrement</button>
    //     </div>
    // );