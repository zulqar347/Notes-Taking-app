"use server";

const HomePage = () => {
  function createNote(formData) {
    const title = formData.get("title");
    const content = formData.get("content");
    console.log("Creating note:", { title, content });
  }
  return (
    <div className="p-6 max-w-md mx-auto bg-amber-50 w-full rounded-xl shadow-md space-y-4">
      <h1 className="text-2xl font-bold mb-4">Quick Notes</h1>

      <form className="flex flex-col gap-3" action={createNote}>
        <h3 className="text-lg font-semibold">Create a Note</h3>

        <label>
          <b>Title</b>
        </label>
        <input type="text" name="title" className="border p-2 rounded" />

        <label>
          <b>Content</b>
        </label>
        <input type="text" name="content" className="border p-2 rounded" />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded mt-2"
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default HomePage;
