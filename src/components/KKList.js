import React from "react";
import KKItem from "./KKItem";

export default function KKList({ data, onEdit, onDelete }) {
  return (
    <table border="1" className="table-kk">
      <thead>
        <tr>
          <th>Nama</th>
          <th>NIK</th>
          <th>Tempat Lahir</th>
          <th>Tanggal Lahir</th>
          <th>Jenis Kelamin</th>
          <th>Agama</th>
          <th>Status</th>
          <th>Pekerjaan</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <KKItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}
