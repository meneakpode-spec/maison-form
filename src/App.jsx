
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import StoryPage from "./pages/StoryPage";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/new-arrivals"
          element={
            <CollectionPage
              collection="new-arrivals"
              eyebrow="JUST LANDED"
              title="New Arrivals"
              description="Discover the latest pieces selected for the modern wardrobe."
            />
          }
        />

        <Route
          path="/women"
          element={
            <CollectionPage
              collection="Women"
              eyebrow="THE WOMENSWEAR EDIT"
              title="Designed for her."
              description="Thoughtful silhouettes and contemporary essentials for every day."
            />
          }
        />

        <Route
          path="/men"
          element={
            <CollectionPage
              collection="Men"
              eyebrow="THE MENSWEAR EDIT"
              title="Modern essentials."
              description="Versatile pieces that bring confidence to everyday dressing."
            />
          }
        />

        <Route
          path="/accessories"
          element={
            <CollectionPage
              collection="Accessories"
              eyebrow="THE FINISHING TOUCH"
              title="Details matter."
              description="Complete your look with carefully selected accessories."
            />
          }
        />

        <Route path="/our-story" element={<StoryPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
