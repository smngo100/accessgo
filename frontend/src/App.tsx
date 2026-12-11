import { BrowserRouter, Routes, Route } from "react-router";
import { DemoControlsPage } from "./pages/DemoControlsPage";
import "./App.css";
import { TripPage } from "./pages/TripPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DemoControlsPage />} />

        {/* Simulate shuttle arrival */}
        <Route path="/requestedTrip" element={<TripPage />} />
        <Route path="/confirmedRequest" element={<TripPage />} />

        {/* Simulate ramp failure */}
        <Route
          path="/rampFailure"
          element={<TripPage key="failure" rampFailure />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
