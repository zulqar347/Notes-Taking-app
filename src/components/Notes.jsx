"use server";

const Notes = () => {
  return (
    <div className="p-6 max-w-md mx-auto bg-amber-50 w-full rounded-xl shadow-md space-y-4 mt-4">
      <h1 className="text-xl font-bold mb-2">Notes List</h1>

      <div className="flex items-center justify-between bg-white p-3 rounded-md shadow">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-note-sticky text-yellow-600 text-lg"></i>
          <p className="font-medium">Note Title 1</p>
        </div>
        <i className="fa-solid fa-pen-to-square"></i>

        <i className="fa-solid fa-trash text-red-600 cursor-pointer text-lg"></i>
      </div>
    </div>
  );
};

export default Notes;
