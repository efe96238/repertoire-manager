import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import "./App.css";

function App() {
  const [folders, setFolders] = useState([]);

  return (
    <div className="flex h-screen">
      <Sidebar
        folders={folders}
        onAddFolder={(name) => setFolders([...folders, name])}
      />
      <main className="flex-1 bg-neutral-800">
      </main>
    </div>
  );
}

export default App;