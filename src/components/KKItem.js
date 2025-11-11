import React from "react";

export default function KKItem({ item, onEdit, onDelete }) {
  return (
    <tr>
      <td>{item.nama}</td>
      <td>{item.nik}</td>
      <td>{item.tempatLahir}</td>
      <td>{item.tanggalLahir}</td>
      <td>{item.jenisKelamin}</td>
      <td>{item.agama}</td>
      <td>{item.statusPerkawinan}</td>
      <td>{item.pekerjaan}</td>
      <td>
        <button onClick={() => onEdit(item)}>Edit</button>
        <button onClick={() => onDelete(item.id)}>Hapus</button>
      </td>
    </tr>
  );
}
