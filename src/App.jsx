import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [incidents, setIncidents] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("Low");

  const fetchIncidents = async () => {
    const res = await axios.get(`${API_URL}/incidents`);
    setIncidents(res.data);
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const addIncident = async () => {
    await axios.post(`${API_URL}/incidents`, {
      title,
      description,
      severity,
    });
    setTitle("");
    setDescription("");
    fetchIncidents();
  };

  const deleteIncident = async (id) => {
    await axios.delete(`${API_URL}/incidents/${id}`);
    fetchIncidents();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Incident Tracker Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <input
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select
            className="border rounded-lg p-2"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <button
          onClick={addIncident}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
        >
          Add Incident
        </button>

        <div className="mt-8 space-y-4">
          {incidents.map((incident) => (
            <div
              key={incident.id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm"
            >
              <div>
                <h2 className="font-semibold text-lg text-gray-800">
                  {incident.title}
                </h2>
                <p className="text-gray-600">{incident.description}</p>
                <span className="text-sm text-gray-400">
                  Severity: {incident.severity}
                </span>
              </div>

              <button
                onClick={() => deleteIncident(incident.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;