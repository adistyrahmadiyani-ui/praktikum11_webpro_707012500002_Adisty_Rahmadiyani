// const name ="Adisty Rahmadiyani";

// function App(){
  // return(
    // <div>
      // <h1>Hello {name} </h1>
    // </div>
  // );
// }

// export default App;

// import Header from "./Header";

// function App(){
  
  // return(
    // <div>
      // <Header />
        // <p>konten utama aplikasi</p>
    // </div>
  // );
// }

// export default App;

/*import Profile from "./Profile";

function App(){
  return(

    <div>
      <Profile name="Adisty Rahmadiyani" role="Frontend Developer"/>
    </div>
  );
}

export default App;


import { useState } from "react";

function App(){

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return(
    <div>
      <p>Nilai Count: {count}</p>
      <button onClick={()=>setCount(count + 1)}>Tambah </button>

      <input
      type="text"
      value={name}
      onChange={(e)=> setName(e.target.value)}
      />
      <p>Nama: {name}</p>
    </div>
  );
}


export default App;*/


import React, { useState } from 'react';
import './App.css'; // Memasukkan file CSS yang telah dipisah

function App() {
  // State untuk menyimpan array daftar aktivitas mahasiswa
  const [activities, setActivities] = useState([
    { id: 1, name: 'Mengikuti Kuliah Pemrograman Web' },
    { id: 2, name: 'Mengerjakan Tugas Praktikum React' }
  ]);

  // State untuk menyimpan data input teks aktivitas baru
  const [inputActivity, setInputActivity] = useState('');

  // Fungsi untuk menambahkan aktivitas baru ke dalam array
  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!inputActivity.trim()) return;

    const newActivityItem = {
      id: Date.now(),
      name: inputActivity
    };

    setActivities([...activities, newActivityItem]);
    setInputActivity('');
  };

  // Fungsi untuk menghapus salah satu item dari list
  const handleDeleteActivity = (id) => {
    const updatedActivities = activities.filter((item) => item.id !== id);
    setActivities(updatedActivities);
  };

  return (
    <div className="container">
      <h2 className="title">Aplikasi Daftar Aktivitas Mahasiswa</h2>

      {/* Form untuk menambahkan aktivitas baru */}
      <form onSubmit={handleAddActivity} className="form-group">
        <input
          type="text"
          placeholder="Masukkan nama aktivitas..."
          value={inputActivity}
          onChange={(e) => setInputActivity(e.target.value)}
          className="input-text"
        />
        <button type="submit" className="btn-add">
          Tambah
        </button>
      </form>

      {/* Conditional Rendering: Tampilkan pesan khusus jika list kosong */}
      {activities.length === 0 ? (
        <p className="empty-message">
          Belum ada aktivitas mahasiswa saat ini. Silakan tambahkan!
        </p>
      ) : (
        /* Rendering List menggunakan fungsi map() */
        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity.id} className="activity-item">
              <span className="activity-text">{activity.name}</span>
              {/* Tombol hapus untuk setiap item */}
              <button
                onClick={() => handleDeleteActivity(activity.id)}
                className="btn-delete"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
