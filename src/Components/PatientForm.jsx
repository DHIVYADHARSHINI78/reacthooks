
import React, { useState, useEffect, useContext } from "react";
import { HealthContext } from "../context/HealthContext";

const timeSlots = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","12:30","14:00","14:30","15:00",
  "15:30","16:00","16:30","17:00"
];

const PatientForm = () => {

  const {
    patients,
    addPatient,
    updatePatient,
    editingPatient,
    setEditingPatient,
    dept
  } = useContext(HealthContext);

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: ""
  });

  // ✅ Edit Mode Load
  useEffect(() => {
    if (editingPatient) {
      setForm(editingPatient);
    } else {
      setForm({
        name: "",
        date: "",
        time: ""
      });
    }
  }, [editingPatient]);

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.date || !form.time) {
      alert("Fill all fields");
      return;
    }

    // ✅ Time conflict check
    const conflict = patients.some(
      (p) =>
        p.date === form.date &&
        p.time === form.time &&
        p.id !== editingPatient?.id
    );

    if (conflict) {
      alert("Time slot already booked!");
      return;
    }

    if (editingPatient) {
      updatePatient({
        ...form,
        id: editingPatient.id,
        dept
      });
    } else {
      addPatient({
        ...form,
        id: Date.now(),
        dept
      });
    }

    setForm({ name: "", date: "", time: "" });
  };

  return (
    <div className="card mb-4 shadow-sm">

      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {editingPatient
            ? "Edit Appointment"
            : "New Appointment"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label">
              Patient Name
            </label>
            <input
              type="text"
              className="form-control"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value
                })
              }
            />
          </div>

          {/* Date + Time */}
          <div className="row mb-3">

            <div className="col-6">
              <label className="form-label">
                Date
              </label>
              <input
                type="date"
                className="form-control"
                value={form.date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    date: e.target.value
                  })
                }
              />
            </div>

            <div className="col-6">
              <label className="form-label">
                Time
              </label>

              <select
                className="form-select"
                value={form.time}
                onChange={(e) =>
                  setForm({
                    ...form,
                    time: e.target.value
                  })
                }
              >
                <option value="">
                  Select Time
                </option>

                {timeSlots.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-2">

            <button
              type="submit"
              className="btn btn-primary flex-grow-1"
            >
              {editingPatient
                ? "Update"
                : "Book Appointment"}
            </button>

            {editingPatient && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  setEditingPatient(null)
                }
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </div>
    </div>
  );
};

export default PatientForm;