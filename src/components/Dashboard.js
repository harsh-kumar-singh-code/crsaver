import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Assignment');
  const [loading, setLoading] = useState(false);
  const [myUploads, setMyUploads] = useState([]);

  const fetchMyUploads = async () => {
    const q = query(collection(db, "resources"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    setMyUploads(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => { fetchMyUploads(); }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file!");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ml_default"); // Harsh's Preset

    try {
      // Using Harsh's Cloud Name: drzymbkqv
      const res = await fetch("https://api.cloudinary.com/v1_1/drzymbkqv/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      
      await addDoc(collection(db, "resources"), {
        title,
        category,
        fileUrl: data.secure_url,
        createdAt: serverTimestamp(),
      });

      alert("🚀 File Published!");
      setTitle('');
      setFile(null);
      fetchMyUploads();
    } catch (err) {
      alert("Upload failed. Check Cloudinary settings.");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if(window.confirm("Delete this file?")) {
      await deleteDoc(doc(db, "resources", id));
      fetchMyUploads();
    }
  };

  return (
    <div>
      <div className="card">
        <h3 style={{ color: '#38bdf8', marginTop: 0 }}>📤 New Upload</h3>
        <form onSubmit={handleUpload}>
          <input type="text" placeholder="Subject Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Assignment">📝 Assignment</option>
            <option value="Note">📚 Lecture Notes</option>
            <option value="Book">📖 E-Book</option>
          </select>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
          <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Publish to Class"}</button>
        </form>
      </div>

      <div className="card">
        <h3 style={{ color: '#f87171', marginTop: 0 }}>🗑️ Manage My Files</h3>
        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
          {myUploads.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #334155', alignItems: 'center' }}>
              <span style={{ fontSize: '14px' }}>{item.title}</span>
              <button onClick={() => handleDelete(item.id)} style={{ width: '70px', padding: '5px', background: '#e74c3c', fontSize: '12px' }}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;