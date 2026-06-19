import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import Home from "./components/Home";
import FolderPage from "./components/FolderPage";
import { Routes, Route } from "react-router-dom";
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/folder/:foldername" element={<FolderPage />}/>
        </Routes>
      </main>
    </div>
  );
}

export default App;