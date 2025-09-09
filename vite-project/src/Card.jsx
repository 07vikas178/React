
import profi from "./assets/Profile.jpg";

function Card(props){
  const views={
    loggedIn:(
        <div className='card'>
          <img src={profi} alt="profile" style={{ width: "200px" }}></img>
        <h1>{props.name}</h1>
        <p>I'am {props.name}</p>
        </div>
    ),
    loggedOut:(
    <h1>Please log in</h1>
  )
};
return props.isLoggedIn? views.loggedIn : views.loggedOut;
}


export default Card
 