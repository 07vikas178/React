// import { createBrowserRouter , RouterProvider} from "react-router-dom"
// import Navbar from "./routers"
// function App() {
//   const router=createBrowserRouter([
//     {
//       path:"/",
//       element:<><Navbar/><h1>Welcome to home</h1></>
//     },
//     {
//       path:"/about",
//       element:<><h2>Here's the about - page</h2></>
//     }
//   ])
//   return (
//     <>
//     <RouterProvider router={router}/>
//     </>
//   )
// }
// export default App
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./routers";
import Card from "./Card";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Welcome Home</h1>} />
        <Route path="/card" element={<Card name="Vikas" isLoggedIn={true} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

