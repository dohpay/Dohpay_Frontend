import { useEffect, useState } from "react";
import { api } from "../../data/api";

function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch quotes from backend
  const fetchQuotes = async () => {
    try {
      const res = await fetch(`${api}/quotes/getQuotes`);
      const data = await res.json();
      // Backend returns { success, total, page, pages, quotes }
      setQuotes(data.quotes || []);
    } catch (err) {
      console.error("Error fetching quotes:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Delete a quote by ID
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this quote?")) return;
    try {
      const res = await fetch(`${api}/quotes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      // Remove it from state without refetching
      setQuotes((prev) => prev.filter((q) => q.id !== id));
    } catch (err) {
      console.error("Error deleting quote:", err);
      alert("Failed to delete quote");
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  if (loading) return <p>Loading quotes...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Quote Requests</h1>
      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Business</th>
            <th className="border p-2">Message</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {quotes.length === 0 ? (
            <tr>
              <td colSpan="6" className="p-4 text-center text-gray-500">
                No quotes found
              </td>
            </tr>
          ) : (
            quotes.map((q) => (
              <tr key={q.id}>
                <td className="border p-2">{q.name}</td>
                <td className="border p-2">{q.email}</td>
                <td className="border p-2">{q.phone}</td>
                <td className="border p-2">{q.businessType}</td>
                <td className="border p-2">{q.message}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleDelete(q.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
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

export default QuotesPage;
