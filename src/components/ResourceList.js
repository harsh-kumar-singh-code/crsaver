import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const ResourceList = () => {
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Firestore se real-time data fetch karna
    const q = query(collection(db, "resources"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setResources(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Search Logic: Title ya Category ke basis par filter
  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (cat) => {
    if (cat === "Assignment") return "📝";
    if (cat === "Note") return "📚";
    return "📖";
  };

  return (
    <div style={{ marginTop: '30px' }}>
      {/* Search Input Section */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#f8fafc', marginBottom: '15px' }}>📂 Study Materials</h2>
        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            placeholder="🔍 Search by subject or title (e.g. Maths, Assignment...)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              paddingLeft: '40px', 
              background: '#1e293b', 
              border: '2px solid #334155',
              fontSize: '15px'
            }}
          />
        </div>
      </div>

      {/* Resources Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '20px' 
      }}>
        {filteredResources.length > 0 ? (
          filteredResources.map(res => (
            <div key={res.id} className="card" style={{ margin: 0, borderLeft: '4px solid #38bdf8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '20px' }}>{getIcon(res.category)}</span>
                <small style={{ color: '#64748b' }}>
                  {res.createdAt?.toDate().toLocaleDateString()}
                </small>
              </div>
              <h3 style={{ margin: '15px 0 5px 0', color: '#f1f5f9' }}>{res.title}</h3>
              <p style={{ color: '#38bdf8', fontSize: '13px', fontWeight: 'bold', marginBottom: '15px' }}>
                {res.category.toUpperCase()}
              </p>
              
              {/* Simple Link: No transformations to avoid 400 Error */}
              <a 
                href={res.fileUrl} 
                target="_blank" 
                rel="noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <button style={{ 
                  padding: '10px', 
                  fontSize: '14px', 
                  background: 'transparent', 
                  border: '1px solid #38bdf8', 
                  color: '#38bdf8',
                  cursor: 'pointer'
                }}>
                  View Document
                </button>
              </a>
            </div>
          ))
        ) : (
          <p style={{ color: '#94a3b8' }}>No matching resources found.</p>
        )}
      </div>
    </div>
  );
};

export default ResourceList;