import { useParams } from "react-router-dom";

const movies = {
  inception: { title: "Inception", desc: "A mind-bending thriller." },
  deadpool: { title: "Deadpool", desc: "Immortal with cancer, lots of humor." },
  johnwick: { title: "John Wick", desc: "Mass, action-packed movie." },
  avengers: { title: "Avengers", desc: "Superheroes unite to save the world." },
};

function MovieDetail() {
  const { id } = useParams();
  const movie = movies[id];

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.desc}</p>
    </div>
  );
}

export default MovieDetail;
