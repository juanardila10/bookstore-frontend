"use client";
import { useState } from 'react';
import { useAuthors } from '@/context/AuthorContext';
import { Author } from '@/types/author';

export default function AuthorsPage() {
  const { authors, updateAuthor, deleteAuthor } = useAuthors();
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Author | null>(null);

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

  return (
    <section>
      <h1>Authors</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {authors.map((author) => (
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