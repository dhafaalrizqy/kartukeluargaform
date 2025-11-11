import React, { useState, useEffect } from "react";

export default function KKForm({ onAdd, onEdit, editData }) {
  const initialForm = {
    nama: "",
    nik: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    agama: "",
    statusPerkawinan: "",
    pekerjaan: "",
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editData) onEdit(form);
    else onAdd(form);
    setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="form-kk">
      <input name="nama" value={form.nama} onChange={handleChange} placeholder="Nama" required />
      <input name="nik" value={form.nik} onChange={handleChange} placeholder="NIK" required />
      <input name="tempatLahir" value={form.tempatLahir} onChange={handleChange} placeholder="Tempat Lahir" />
      <input type="date" name="tanggalLahir" value={form.tanggalLahir} onChange={handleChange} />
      <input name="jenisKelamin" value={form.jenisKelamin} onChange={handleChange} placeholder="Jenis Kelamin" />
      <input name="agama" value={form.agama} onChange={handleChange} placeholder="Agama" />
      <input name="statusPerkawinan" value={form.statusPerkawinan} onChange={handleChange} placeholder="Status Perkawinan" />
      <input name="pekerjaan" value={form.pekerjaan} onChange={handleChange} placeholder="Pekerjaan" />
      <button type="submit">{editData ? "Update" : "Tambah"}</button>
    </form>
  );
}
