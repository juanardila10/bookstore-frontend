"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Author } from '@/types/author';

interface AuthorContextType {
  authors: Author[];
  addAuthor: (author: Author) => void;
  updateAuthor: (author: Author) => void;
  deleteAuthor: (id: number) => void;
}

const AuthorContext = createContext<AuthorContextType | undefined>(undefined);

export function AuthorProvider({ children }: { children: React.ReactNode }) {
  const [authors, setAuthors] = useState<Author[]>([]);
  useEffect(() => {
    fetch("http://127.0.0.1:8080/api/authors")
      .then((res) => res.json())
      .then((data: Author[]) => setAuthors(data))
  }, []);

  const addAuthor = (newAuthor: Author) => setAuthors([...authors, newAuthor]);
  
  const updateAuthor = (updatedAuthor: Author) => {
    setAuthors(authors.map(a => a.id === updatedAuthor.id ? updatedAuthor : a));
  };

  const deleteAuthor = (id: number) => {
    setAuthors(authors.filter(a => a.id !== id));
  };

  return (
    <AuthorContext.Provider value={{ authors, addAuthor, updateAuthor, deleteAuthor }}>
      {children}
    </AuthorContext.Provider>
  );
}

export const useAuthors = () => {
  const context = useContext(AuthorContext);
  return context;
};

