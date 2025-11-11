import React, { useState } from "react";
import KKList from "./components/KKList";
import KKForm from "./components/KKForm";
import dataKK from "./data/dataKK.json";
import "./App.css";

function App() {
  const [anggota, setAnggota] = useState(dataKK);
  const [editData, setEditData] = useState(null);

  const handleAdd = (newData) => {
    setAnggota([...anggota, { ...newData, id: Date.now() }]);
  };

  const handleEdit = (updatedData) => {
    setAnggota(
      anggota.map((item) => (item.id === updatedData.id ? updatedData : item))
    );
    setEditData(null);
  };

  const handleDelete = (id) => {
    setAnggota(anggota.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <h1>📋 Data Kartu Keluarga</h1>
      <KKForm onAdd={handleAdd} onEdit={handleEdit} editData={editData} />
      <KKList data={anggota} onEdit={setEditData} onDelete={handleDelete} />
    </div>
  );
}

export default App;


