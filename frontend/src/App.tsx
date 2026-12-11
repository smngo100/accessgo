import { BrowserRouter, Routes, Route } from "react-router";
import { DemoControlsPage } from "./pages/DemoControlsPage";
import "./App.css";
import { RequestedTripPage } from "./pages/RequestedTripPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DemoControlsPage />} />

        {/* Simulate shuttle arrival */}
        <Route path="/requestedTrip" element={<RequestedTripPage />} />
        <Route path="/confirmedRequest" element={<RequestedTripPage />} />

        {/* Simulate ramp failure */}
        {/* <Route path="/rampFailure" element={<RampFailurePage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
