import { BrowserRouter, Routes, Route } from "react-router";
import { DemoControlsPage } from "./pages/DemoControlsPage";
import "./App.css";
import { RequestedTripPage } from "./pages/RequestedTripPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DemoControlsPage />} />
        <Route path="/requestedTrip" element={<RequestedTripPage />} />
        {/* <Route path="/rampFailure" element={<RampFailurePage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
