import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Menu } from "lucide-react";

export function Sidebar({ folders, onAddFolder }) {

  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (trimmed && !folders.includes(trimmed)) {
      onAddFolder(trimmed);
    }
    setNewName("");
    setIsAdding(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute top-3 left-3 z-10 p-1 rounded hover:bg-neutral-700 cursor-pointer"
      >
        <Menu className="w-5 h-5 text-neutral-300" />
      </button>
    );
  }

  return (
    <aside className="w-56 bg-neutral-900 border-r border-neutral-700 p-4">
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 rounded hover:bg-neutral-700 cursor-pointer"
        >
          <Menu className="w-5 h-5 text-neutral-300" />
        </button>
        <h2 className="text-xs font-medium text-neutral-500 uppercase">
          Repertoire Manager
        </h2>
      </div>

      <nav className="flex flex-col gap-1">
        <button className="text-left px-2 py-1.5 rounded text-sm text-neutral-300 hover:bg-neutral-800 cursor-pointer"
          onClick={() => navigate("/")}>
          Home
        </button>

        {folders.map((folder) => (
          <button
            key={folder}
            className="text-left px-2 py-1.5 rounded text-sm text-neutral-300 hover:bg-neutral-800 cursor-pointer"
            onClick={() => navigate(`/folder/${folder}`)}
          >
            {folder}
          </button>
        ))}

        {isAdding ? (
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
              if (e.key === "Escape") setIsAdding(false);
            }}
            onBlur={handleAdd}
            placeholder="Folder name..."
            className="px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-600 rounded text-neutral-200 outline-none"
          />
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-2 py-1.5 rounded text-sm text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Folder
          </button>
        )}
      </nav>
    </aside>
  );
}