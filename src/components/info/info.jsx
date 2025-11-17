import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAtom } from 'jotai';
import { itemAtom, getByIdAtom } from '../../atom/atom';
import { Card, Spin } from 'antd';
import { Link } from 'react-router-dom'

const Info = () => {
  const { id } = useParams();
  const [item, setItem] = useAtom(itemAtom);
  const [, getItemById] = useAtom(getByIdAtom);

  useEffect(() => {
    if (id) {
      getItemById(id);
    }
  }, [id, getItemById]);

  if (!item) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <Spin size="large" />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 className='text-center text-[45px] text-white' style={{ textAlign: 'center', marginBottom: 20 }}>Info from: {item.name}</h1>
      <Card style={{ maxWidth: 400, margin: '0 auto', boxShadow: '0px 0px 10px grey' }}>
        <h2 className='text-[24px]'>ID: {item.id}</h2>
        <h3 className='text-[20px]'>Имя: {item.name}</h3>
        <p className='text-[18px]'>Возраст: {item.age}</p>
        <p className='text-[17px]'>Статус: <span style={{ color: item.status ? 'green' : 'red' }}>
          {item.status ? 'Active' : 'Inactive'}
        </span></p>
        <Link to={'/dbjson'}>Home</Link>
      </Card>
    </div>
  );
};

export default Info;