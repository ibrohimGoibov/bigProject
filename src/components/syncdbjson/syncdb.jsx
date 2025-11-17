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
    <div className="min-h-screen bg-gradient-to-br from-[blue-50] to-[indigo-100] bg-white py-[32px] px-[16px] sm:px-[24px] lg:px-[32px]">
      <div className="max-w-7xl mx-auto text-center mb-[48px]">
        <h1 className="text-[32px] font-bold text-[gray-900] mb-[8px]">Sync Todo App</h1>
        <p className="text-[gray-600] text-[18px]">Manage users with Jotai state</p>
      </div>

      <div className="max-w-md mx-auto mb-[48px]">
        <div className="bg-[white] rounded-[20px] shadow-lg p-[24px] border border-[gray-200]">
          <div className="flex flex-col sm:flex-row gap-[16px]">
            <Input
              placeholder="Name"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="rounded-[12px] border-[gray-300] focus:border-[blue-500] focus:ring-1 focus:ring-[blue-500]"
            />
            <Input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="rounded-[12px] border-[gray-300] focus:border-[blue-500] focus:ring-1 focus:ring-[blue-500]"
            />
            <Button 
              type="primary" 
              onClick={handleAdd}
              className="rounded-[12px] bg-[blue-600] hover:bg-[blue-700] text-[white] font-medium py-[8px] px-[16px] w-full sm:w-auto"
            >
              Add User
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {data.map((e) => (
            <div 
              key={e.id}
              className="rounded-[20px] shadow-md hover:shadow-lg transition-shadow duration-[200ms] border-0 transform hover:scale-[1.02] bg-[white] p-[20px]"
              style={{ width: '100%' }}
            >
              <div className="space-y-[12px]">
                <div className="font-semibold text-[18px] text-[gray-800]">
                  {e.name}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-[gray-600]">Age:</span>
                  <span className="text-[16px] font-semibold text-[blue-600]">{e.age}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-[gray-600]">Status:</span>
                  <span className={`px-[12px] py-[4px] rounded-full text-sm font-medium ${
                    e.status ? 'bg-[green-100] text-[green-800]' : 'bg-[red-100] text-[red-800]'
                  }`}>
                    {e.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-xs text-[gray-500] mt-[8px]">ID: {e.id}</p>
              </div>
              <div className="mt-[16px] pt-[16px] border-t border-[gray-200] space-y-[8px]">
                <Button 
                  danger 
                  onClick={() => deleteTodo(e.id)}
                  className="w-full rounded-[8px] bg-[red-500] hover:bg-[red-600] text-[white]"
                >
                  Delete
                </Button>
                <Button 
                  type="primary" 
                  onClick={() => showModal(e)}
                  className="w-full rounded-[8px] bg-[blue-600] hover:bg-[blue-700] text-[white]"
                >
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        title="Edit User"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        closable={true} 
        okText="Save"
        cancelText="Cancel"
        className="rounded-[12px]"
        okButtonProps={{ className: 'bg-[blue-600] hover:bg-[blue-700] rounded-[8px]' }}
        cancelButtonProps={{ className: 'rounded-[8px]' }}
      >
        <div className="space-y-[16px]">
          <Input 
            placeholder="Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="rounded-[8px] border-[gray-300] focus:border-[blue-500] focus:ring-1 focus:ring-[blue-500]"
          />
          <Input 
            type="number"
            placeholder="Age"
            value={editAge}
            onChange={(e) => setEditAge(e.target.value)}
            className="rounded-[8px] border-[gray-300] focus:border-[blue-500] focus:ring-1 focus:ring-[blue-500]"
          />
        </div>
      </Modal>
    </div>
  );
};

export default Syncdb;