"use client";
import axios from "axios";
import React, { useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);

  function createNote(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = formData.get("title");
    const content = formData.get("content");
    if (!title || !content) return;
    axios
      .post("/api/notes", { title, content })
      .then(
        (response) => console.log("Notes saved", response.data),
        window.location.reload()
      )
      .catch((error) => console.error("Error saving note:", error));
  }

  React.useEffect(() => {
    axios
      .get("/api/notes")
      .then((response) => setNotes(response.data.notes))
      .catch((error) => console.error("Error fetching notes:", error));
  }, []);

  function deleteNote(id) {
    axios
      .delete(`/api/notes/${id}`)
      .then(
        (response) => console.log("Note deleted", response.data),
        window.location.reload()
      )
      .catch((error) => console.error("Error deleting note:", error));
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-4 flex justify-center items-start text-gray-700">
      <div className="w-full max-w-3xl space-y-6">
        {/* Create Note */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-gray-200">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4 text-center">
            📝 Quick Notes
          </h1>

          <form className="flex flex-col gap-4" onSubmit={createNote}>
            <div>
              <label className="font-semibold">Title</label>
              <input
                type="text"
                name="title"
                className="w-full mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold">Content</label>
              <input
                type="text"
                name="content"
                className="w-full mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white p-3 rounded-lg transition-all hover:bg-blue-700 active:scale-95 shadow-md"
            >
              ➕ Add Note
            </button>
          </form>
        </div>

        {/* Notes List */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-gray-200">
          <h1 className="text-2xl font-semibold mb-4">📌 Notes List</h1>

          {notes.length === 0 && (
            <p className="text-gray-500 italic text-center">No notes yet...</p>
          )}

          <div className="space-y-3">
            {notes.map((note) => (
              <div
                key={note._id}
                className="flex justify-between items-center bg-gray-50 hover:bg-white p-4 rounded-xl shadow-sm border border-gray-200 transition-all"
              >
                <div className="flex items-center gap-3">
                  <i className="fa-solid fa-note-sticky text-yellow-600 text-xl"></i>
                  <p className="font-semibold">{note.title}</p>
                </div>

                <div className="flex gap-4">
                  {/* <i className="fa-solid fa-pen-to-square cursor-pointer text-gray-600 hover:text-blue-600 text-lg"></i> */}

                  <i
                    className="fa-solid fa-trash cursor-pointer text-red-600 hover:text-red-800 text-lg"
                    onClick={() => deleteNote(note._id)}
                  ></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
