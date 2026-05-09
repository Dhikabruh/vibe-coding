import {
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import MonthDetail from "./pages/MonthDetail";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/month/:monthName"
        element={<MonthDetail />}
      />
    </Routes>
  );
}