import { useEffect, useState } from "react";
import { api } from "../../data/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loadingIds, setLoadingIds] = useState([]); // track deleting rows

  // Fetch all messages
  useEffect(() => {
    fetch(`${api}/contacts/getcontacts`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setMessages(Array.isArray(data) ? data : data.contacts || []);
      })
      .catch((err) => {
        console.error("Error fetching messages:", err);
        toast.error("Failed to fetch messages");
      });
  }, []);

  // Delete a message
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      setLoadingIds((prev) => [...prev, id]);
      const res = await fetch(`${api}/contacts/${id}`, { method: "DELETE" });

      if (!res.ok) throw new Error("Failed to delete");

      setMessages((prev) => prev.filter((m) => m.id !== id));
      toast.success("Message deleted successfully");
    } catch (error) {
      console.error("Error deleting message:", error);
      toast.error("Failed to delete the message. Please try again.");
    } finally {
      setLoadingIds((prev) => prev.filter((item) => item !== id));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Contact Messages</h1>
      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Message</th>
            <th className="border p-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((m) => (
            <tr key={m.id}>
              <td className="border p-2">{m.name}</td>
              <td className="border p-2">{m.email}</td>
              <td className="border p-2">{m.message}</td>
              <td className="border p-2 text-center">
                <button
                  onClick={() => handleDelete(m.id)}
                  disabled={loadingIds.includes(m.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
                >
                  {loadingIds.includes(m.id) ? "Deleting…" : "Delete"}
                </button>
              </td>
            </tr>
          ))}
          {messages.length === 0 && (
            <tr>
              <td colSpan="4" className="border p-4 text-center text-gray-500">
                No messages found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ Toast container – only once per app, but safe to include here if not global */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
