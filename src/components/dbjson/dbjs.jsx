import { useAtom } from 'jotai';
import { useState } from 'react';
import { addAtom1, deleteAtom1, editInfo, info, searchTerm, statusFilter } from '../../atom/atom1';
import { Card, Input, Button, Modal } from 'antd';

const Syncdb = () => {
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
    if (text.trim() && age.trim()) {
      add({ name: text.trim(), age: parseInt(age.trim(), 10) });
      setText('');
      setAge('');
    }
  };

  return (
    <div className='bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 h-[100vh]'>
      <div>
        <h1>Sync Todo App</h1>
        <p>Manage users with Jotai state</p>
      </div>

      <div>
        <div>
          <div>
            <Input
              placeholder="Name"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            <Button 
              type="primary" 
              onClick={handleAdd}
            >
              Add User
            </Button>
          </div>
        </div>
      </div>

      <div>
        <div className='flex items-center flex-wrap justify-evenly '>
          {data.map((e) => (
            <Card  title="Card title" variant="borderless" style={{ width: 300 }}>
            <div key={e.id}>
              <div>
                <h1>{e.name}</h1>
                <div>
                  <span>Age:</span>
                  <span>{e.age}</span>
                </div>
                <div>
                  <span>Status:</span>
                  <span>
                    {e.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p>ID: {e.id}</p>
              </div>
              <div>
                <Button 
                  danger 
                  onClick={() => deleteTodo(e.id)}
                  >
                  Delete
                </Button>
                <Button 
                  type="primary" 
                  onClick={() => showModal(e)}
                >
                  Edit
                </Button>
              </div>
            </div>
                  </Card>
          ))}
        </div>
        {data.length === 0 && (
          <div>
            <p>No users yet. Add one above!</p>
          </div>
        )}
      </div>

      <Modal
        title="Edit User"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        closable={true} 
        okText="Save"
        cancelText="Cancel"
      >
        <div>
          <Input 
            placeholder="Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <Input 
            type="number"
            placeholder="Age"
            value={editAge}
            onChange={(e) => setEditAge(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Syncdb;