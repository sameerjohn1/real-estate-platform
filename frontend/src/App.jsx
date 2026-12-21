import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Properties from "./pages/shared/Properties";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
      </Routes>
    </div>
  );
};

export default App;
