import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to MovieApp 🎬</h1>
      <h4>Select movies</h4>
      <ul>
        <li><Link to="/movies/inception">Inception</Link></li>
        <li><Link to="/movies/deadpool">Deadpool</Link></li>
        <li><Link to="/movies/johnwick">John Wick</Link></li>
        <li><Link to="/movies/avengers">Avengers</Link></li>
      </ul>
    </div>
  );
}

export default Home;
