import { useState } from 'react';
import { usePeopleStore } from '../../store/store1';
import { Button, Modal, Input } from 'antd';

const Syncswagger = () => {
  const { data, addPerson, deletePerson, updatePerson } = usePeopleStore();

  const [text, setText] = useState("");
  const [age, setAge] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingAge, setEditingAge] = useState('');

  const addNew = () => addPerson({ name: text, age: Number(age) });
  const del = (id) => deletePerson(id);

  const showModal = (id) => {
    const person = data.find(p => p.id == id);
    if (person) {
      setEditingId(id);
      setEditingName(person.name);
      setEditingAge(person.age.toString());
      setIsModalOpen(true);
    }
  };

  const handleOk = () => {
    if (editingId && editingName.trim()) {
      updatePerson(editingId, {
        name: editingName,
        age: Number(editingAge)
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setEditingName('');
    setEditingAge('');
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setEditingName('');
    setEditingAge('');
  };

  const toggleStatus = (id) => {
    const person = data.find(p => p.id === id);
    updatePerson(id, { status: !person.status });
  };

  return (
    <div className='bg-white p-4 min-h-screen'>
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Sync CRUD People</h1>      
      <div className="bg-gray-50 p-6 rounded-xl mb-6 border border-gray-200 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Name" 
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input 
            type="number" 
            value={age} 
            onChange={(e) => setAge(e.target.value)} 
            placeholder="Age" 
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button 
          onClick={addNew} 
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold shadow-md"
        >
          Add Person
        </button>
      </div>
      <div className="space-y-4">
        {data.map((e) => (
          <div key={e.id} className="border border-gray-200 p-6 rounded-xl bg-white shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                <input
                  type="checkbox"
                  checked={e.status}
                  onChange={() => toggleStatus(e.id)}
                  className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                />
                <div>
                  <h2 className="font-bold text-lg text-gray-800">{e.name}</h2>
                  <p className="text-gray-600">{e.age} лет</p>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${e.status ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
                    {e.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex space-x-3 mt-3 sm:mt-0">
                <button 
                  onClick={() => del(e.id)} 
                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium shadow-sm"
                >
                  Delete
                </button>
                <Button type="primary" onClick={() => showModal(e.id)}>
                  Edit
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Modal
        title="Edit Person"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Save"
        cancelText="Cancel"
        className="rounded-xl"
      >
        <div className="space-y-4">
          <Input
            placeholder="Name"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Age"
            value={editingAge}
            onChange={(e) => setEditingAge(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Syncswagger;