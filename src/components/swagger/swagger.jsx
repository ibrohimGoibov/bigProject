import React, { useEffect, useState } from 'react';
import { useTodos } from '../../store/store';
import { Link } from 'react-router-dom';
import { Card, Input, Button } from 'antd';

const Swagger = () => {
  const { data, getTodo, addImg, deleteTodo, deleteImg, addTodo, loading, error } = useTodos(); // Добавь loading/error из стора
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [files, setFiles] = useState([]); // Фикс: [] вместо null

  const handleImageAdd = async (e, todoId) => {
    const file = e.target.files[0];
    if (!file) return; // Доп. check
    try {
      await addImg(todoId, file);
      e.target.value = '';
      getTodo();
    } catch (error) {
      console.error(error);
    }
  };

  const fileAdd = async () => {
    if (!name.trim()) return; // Валидация
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", desc);
    files.forEach(file => formData.append("Images", file)); // Лучше forEach вместо цикла
    try {
      await addTodo(formData);
      getTodo(); // Фикс: refetch после add
    } catch (error) {
      console.error(error);
    }
    setName('');
    setDesc('');
    setFiles([]);
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  useEffect(() => {
    getTodo();
  }, []);

  if (loading) return <div>Загрузка...</div>; // Доп. UX
  if (error) return <div>Ошибка: {error}</div>; // Доп.

  return (
    <div>
      <form className='form' onSubmit={(e) => { e.preventDefault(); fileAdd(); }}>
        <Input
          className='inp'
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Todo Name"
        />
        <Input
          className='inp'
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description"
        />
        <Input
          className='inp'
          type="file"
          multiple
          onChange={handleFileChange}
          accept="image/*"
        />
        <Button htmlType="submit" type="primary" loading={loading}>Add Todo</Button> {/* Фикс: htmlType, loading */}
      </form>
      <div className="flex items-center justify-evenly flex-wrap">
        {data.map((e) => (
          <Card
            key={e.id}
            hoverable
            style={{ width: 240 }}
          >
            <h1>{e.name}</h1>
            <h2>{e.description}</h2>
            <h2>{e.isCompleted ? 'Active' : 'Inactive'}</h2>
            <h3>{e.id}</h3>
            <Input
              type="file"
              onChange={(event) => handleImageAdd(event, e.id)}
              accept="image/*"
            />

            {e.images?.map((img) => ( // Фикс: optional chaining
              <div key={img.id}>
                <img 
                  src={`https://to-dos-api.softclub.tj/images/${img.imageName}`} 
                  width={300} 
                  alt={img.imageName || 'Image'}
                />
                <Button onClick={() => deleteImg(img.id)} danger>DeleteImg</Button> {/* danger для красного */}
              </div>
            )) || <p>Нет изображений</p>}

            <Link to={`/infoswagger/${e.id}`}>
              <Button>Info</Button>
            </Link>
            
            <Button onClick={() => deleteTodo(e.id)} danger>Delete</Button> {/* danger */}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Swagger;