import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTodos } from '../../store/store';

const Infoswagger = () => {
  const { id } = useParams();
  const { item: select, error, getById } = useTodos();

  useEffect(() => {
    if (id) {
      getById(id);
    }
  }, [id, getById]);

  const todo = Array.isArray(select) ? select[0] : select;

  return (
    <div className="bg-white p-4">
      <h1>{todo?.name}</h1>
      <h2>{todo?.description}</h2>
      <h2>{todo?.isCompleted ? 'Active' : 'Inactive'}</h2>
      <h3>ID: {todo?.id}</h3>
      
      {todo.images?.map((img) => (
        <div key={img.id} className="mb-2">
          <img 
            src={`https://to-dos-api.softclub.tj/images/${img.imageName}`} 
            width={300}  
          />
          <p>Image ID: {img.id}</p>
        </div>
      ))}
      
      {error && <p>Ошибка: {error}</p>}
      
      <button onClick={() => window.history.back()}>Назад</button>
    </div>
  );
};

export default Infoswagger;