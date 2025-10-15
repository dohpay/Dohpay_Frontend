import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { api } from "../../data/api";

function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Helper: return a full URL no matter what DB stores
  const buildFileUrl = (path) => {
    if (!path) return "#";
    return path.startsWith("http") ? path : `${api}${path}`;
  };

  // Fetch applications on mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch(`${api}/apply/getapplications`);
        if (!res.ok) throw new Error("Failed to fetch applications");
        const data = await res.json();
        setApps(data.applications || []);
      } catch (err) {
        console.error("Error fetching applications:", err);
        setError("Could not load applications.");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this application?")) return;
    try {
      const res = await fetch(`${api}/apply/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setApps((prev) => prev.filter((a) => a.id !== id));
      toast.success("Application deleted successfully");
    } catch (err) {
      console.error("Error deleting application:", err);
      toast.error("Failed to delete application.");
    }
  };

  if (loading) return <p>Loading applications…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-2xl font-bold mb-4">Job Applications</h1>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Position</th>
            <th className="border p-2">Cover Letter</th>
            <th className="border p-2">Resume</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {apps.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                className="border p-4 text-center text-gray-500 italic"
              >
                No applications found.
              </td>
            </tr>
          ) : (
            apps.map((a) => (
              <tr key={a.id}>
                <td className="border p-2">{a.name}</td>
                <td className="border p-2">{a.email}</td>
                <td className="border p-2">{a.position}</td>
                <td className="border p-2">
                  <a
                    href={buildFileUrl(a.coverLetter)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>
                <td className="border p-2">
                  <a
                    href={buildFileUrl(a.resume)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationsPage;
