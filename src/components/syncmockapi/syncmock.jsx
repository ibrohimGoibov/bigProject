import { useAtom } from 'jotai';
import { useState } from 'react';
import { addAtom1, deleteAtom1, editInfo, info, searchTerm, statusFilter } from '../../atom/atom1';
import { Card, Input, Button, Modal } from 'antd';

const Syncmock = () => {
  const [data] = useAtom(info);
  const [, deleteTodo] = useAtom(deleteAtom1);
  const [, add] = useAtom(addAtom1);
  const [, editUser] = useAtom(editInfo);

  const [text, setText] = useState('');
  const [age, setAge] = useState('');

  const [editingItem, setEditingItem] = useState(null);
  const [editName, setEditName] = useState('');
  const [editAge, setEditAge] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setEditName(item.name);
      setEditAge(item.age.toString());
    }
    setIsModalOpen(true);
  };

  const handleOk = () => {
    if (editingItem && editName.trim()) {
      const updates = {
        id: editingItem.id,
        name: editName.trim(),
        age: parseInt(editAge, 10)
      };
      editUser(updates);
      setEditName('');
      setEditAge('');
      setEditingItem(null);
    }
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditName('');
    setEditAge('');
    setEditingItem(null);
  };

  const handleAdd = () => {
      add({ name: text.trim(), age: parseInt(age.trim(), 10) });
      setText('');
      setAge('');
  };

  return (
    <div>
      <h1>Sync Todo App</h1>
      <p>Manage users with Jotai state</p>

      <Card title="Add User" style={{ marginBottom: 16 }}>
        <Input
          placeholder="Name"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ marginBottom: 8 }}
        />
        <Input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ marginBottom: 8 }}
        />
        <Button type="primary" onClick={handleAdd}>
          Add User
        </Button>
      </Card>

      <div className='w-[90%] m-auto flex items-center justify-evenly flex-wrap' style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {data.map((e) => (
          <Card
            key={e.id}
            title={e.name}
            actions={[
              <Button key="edit" onClick={() => showModal(e)}>Edit</Button>,
              <Button key="delete" danger onClick={() => deleteTodo(e.id)}>Delete</Button>
            ]}
            className='w-[400px]'
          >
            <p>Age: {e.age}</p>
            <p>Status: <span style={{ color: e.status ? 'green' : 'red' }}>{e.status ? 'Active' : 'Inactive'}</span></p>
            <p>ID: {e.id}</p>
          </Card>
        ))}
      </div>

      <Modal
        title="Edit User"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Save"
        cancelText="Cancel"
      >
        <Input 
          placeholder="Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          style={{ marginBottom: 8 }}
        />
        <Input 
          type="number"
          placeholder="Age"
          value={editAge}
          onChange={(e) => setEditAge(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default Syncmock;