// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./MovieDetail";
// import Home from "./Home";
// import MovieDetail from "./MovieDetail";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<h1>About this page</h1>} />
//         <Route path="/detail" element={<h1>General movie details page</h1>} />
//         {/* Dynamic route for movies */}
//         <Route path="/movies/:id" element={<MovieDetail />} />
//         {/* Catch-all for unknown routes */}
//         <Route path="*" element={<h1>404 - Page Not Found</h1>} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
import { useEffect, useState } from "react";
import { getPosts } from "../api/api";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((posts) => {
        setData(posts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <ul>
        {data.map((e, index) => (
          <li key={index}>{e.title}</li>  
        ))}
      </ul>
    </div>
  );
}

export default App;
