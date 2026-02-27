
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { HealthProvider } from "./context/HealthContext";
import PatientForm from "./Components/PatientForm";
import PatientList from "./Components/PatientList";

const App = () => {
  return (
    <HealthProvider>
      <div className="min-vh-100 bg-light py-4">
        <div className="container" style={{ maxWidth: "600px" }}>

          <h2 className="text-center mb-4 fw-bold">
            MediSched <span className="text-primary">Pro</span>
          </h2>

          {/* ✅ No Props */}
          <PatientForm />
          <PatientList />

        </div>
      </div>
    </HealthProvider>
  );
};

export default App;