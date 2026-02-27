
import React, { useContext } from "react";
import { HealthContext } from "../context/HealthContext";

const PatientList = () => {

  const {
    patients,
    deletePatient,
    setEditingPatient,
    deleteId,
    setDeleteId,
    dept,
    setDept,
    departments
  } = useContext(HealthContext);

  // ✅ Filter by department
  const filteredPatients =
    patients.filter((p) => p.dept === dept);

  return (
    <div>

      {/* Department Tabs */}
      <ul className="nav nav-tabs mb-3">
        {departments.map((d) => (
          <li className="nav-item" key={d}>
            <button
              className={`nav-link ${
                dept === d ? "active" : ""
              }`}
              onClick={() => setDept(d)}
            >
              {d}
            </button>
          </li>
        ))}
      </ul>

      {/* Empty */}
      {filteredPatients.length === 0 ? (
        <div className="text-center text-muted py-4">
          No appointments found
        </div>
      ) : (

        filteredPatients.map((patient) => (

          <div
            key={patient.id}
            className="card mb-2 shadow-sm"
          >
            <div className="card-body d-flex justify-content-between align-items-center">

              <div>
                <h6 className="mb-1">
                  {patient.name}
                </h6>

                <small className="text-muted">
                  {patient.date} at {patient.time}
                </small>
              </div>

              <div>

                {deleteId === patient.id ? (

                  <div className="d-flex gap-1">

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() =>
                        deletePatient(patient.id)
                      }
                    >
                      Confirm
                    </button>

                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() =>
                        setDeleteId(null)
                      }
                    >
                      Cancel
                    </button>

                  </div>

                ) : (

                  <div>

                    <button
                      className="btn btn-sm btn-outline-primary me-1"
                      onClick={() =>
                        setEditingPatient(patient)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() =>
                        setDeleteId(patient.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                )}

              </div>

            </div>
          </div>

        ))
      )}
    </div>
  );
};

export default PatientList;