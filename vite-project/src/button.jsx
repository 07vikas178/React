

import profi from "./assets/Profile.jpg";

function Button(){
    const handler=(e)=>{
        e.target.style.display="none";
    }
    return (
        <img onClick={(e)=>handler(e)} src={profi}></img>
    );
}
export default Button


// function Button(){
//     const handler=(e)=>e.target.textContent="OUCH! 🤕";
//     return (
//         <button onClick={(e)=>handler(e)}>Click meh!😊</button>
//     )
// }
// export default Button



// function Button(){
//     // const handler=()=>console.log("Stop clicking meh!!");
//     const handler=(name)=>console.log(`${name} Stop cliking meh!!`)
//     return ( <button onClick={()=>handler("Vikas")}> Click meh!! </button>);
// }
// export default Button



// function Button(){
//    let count=0;
//    const handler=(name)=>{
//     if(count<3){
//         count++;
//         console.log(`${name} has clicked meh ${count} times`)
//     }
//     else{
//         console.log(`${name} stop cliking meh!`)
//     }
//    }
//    return (
//     <button onClick={()=>handler("vikas")}>Click meh!!😊</button>
//    )
// }
// export default Button
