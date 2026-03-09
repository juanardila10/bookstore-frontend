"use client";
import { useState } from 'react';
import { useAuthors } from '@/context/AuthorContext';
import { Author } from '@/types/author';

export default function CrearPage() {
  const { addAuthor } = useAuthors();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    description: '',
    image: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      setError("Please fill in the required fields (Name & Description).");
      return;
    }

    const newAuthor: Author = {
      ...formData,
      id: Date.now()
    };

    addAuthor(newAuthor);
    setFormData({ name: '', birthDate: '', description: '', image: '' });
    setError('');
    alert("Author created successfully!");
  };

  return (
    <section>
      <h1>Create New Author</h1>
      <form onSubmit={handleSubmit} aria-labelledby="form-title" style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        {error && <p style={{ color: 'red' }} role="alert">{error}</p>}
        
        <input 
          placeholder="Name" 
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          aria-required="true"
        />
        <input 
          type="date" 
          value={formData.birthDate}
          onChange={e => setFormData({...formData, birthDate: e.target.value})}
        />
        <textarea 
          placeholder="Description"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
          aria-required="true"
        />
        <input 
          placeholder="Image URL" 
          value={formData.image}
          onChange={e => setFormData({...formData, image: e.target.value})}
        />
        <button type="submit">Add Author</button>
      </form>
    </section>
  );
}