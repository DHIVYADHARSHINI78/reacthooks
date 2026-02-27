
import React, { createContext, useState, useEffect } from "react";

export const HealthContext = createContext();

export const HealthProvider = ({ children }) => {

  // -----------------------
  // Department State
  // -----------------------
  const [dept, setDept] = useState("General Practice");

  const departments = [
    "General Practice",
    "Cardiology",
    "Emergency"
  ];

  // -----------------------
  // Patients State
  // -----------------------
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem("patients");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingPatient, setEditingPatient] = useState(null);
  const [deleteId, setDeleteId] = useState(null);


  useEffect(() => {
  console.log(
    "Patients count:",
    patients.length
  );
}, [patients.length]);
  // ✅ Auto Save
  useEffect(() => {
    localStorage.setItem(
      "patients",
      JSON.stringify(patients)
    );
  }, [patients]);

  // -----------------------
  // CRUD FUNCTIONS
  // -----------------------

  const addPatient = (patient) => {
    setPatients([...patients, patient]);
  };

  const deletePatient = (id) => {
    setPatients(
      patients.filter((p) => p.id !== id)
    );
    setDeleteId(null);
  };

  const updatePatient = (updated) => {
    setPatients(
      patients.map((p) =>
        p.id === updated.id ? updated : p
      )
    );
    setEditingPatient(null);
  };

  return (
    <HealthContext.Provider
      value={{
        // department
        dept,
        setDept,
        departments,

        // patients
        patients,
        addPatient,
        deletePatient,
        updatePatient,
        editingPatient,
        setEditingPatient,
        deleteId,
        setDeleteId
      }}
    >
      {children}
    </HealthContext.Provider>
  );
};