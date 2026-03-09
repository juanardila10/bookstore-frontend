"use client";
import { useState } from 'react';
import { useAuthors } from '@/context/AuthorContext';
import { Author } from '@/types/author';

export default function AuthorsPage() {
  const { authors, updateAuthor, deleteAuthor } = useAuthors();
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Author | null>(null);
  const [filter, setFilter] = useState<string>('');

  const filteredAuthors = authors.filter(author => author.name.toLowerCase().includes(filter.toLowerCase()));


  const startEdit = (author: Author) => {
    setEditId(author.id);
    setEditData({ ...author });
  };

  const handleSaveEdit = () => {
    if (editData) {
      updateAuthor(editData);
      setEditId(null);
    }
  };

  
  if (filter && filteredAuthors.length === 0) {
    return (
      <section>
        <h1>Authors</h1>
        <input
          type="text"
          placeholder="Filter by name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <p>No matches found.</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Authors</h1>
      <input
        type="text"
        placeholder="Filter by name..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
    
        {filteredAuthors.map((author) => (
          <div key={author.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            {editId === author.id ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <input value={editData?.name} onChange={e => setEditData({...editData!, name: e.target.value})} />
                <textarea value={editData?.description} onChange={e => setEditData({...editData!, description: e.target.value})} />
                <button onClick={handleSaveEdit}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <img src={author.image} alt={author.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <h3>{author.name}</h3>
                <p>{author.description}</p>
                <button onClick={() => startEdit(author)}>Edit</button>
                <button onClick={() => deleteAuthor(author.id)} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}