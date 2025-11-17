import { atom } from "jotai";

export const info = atom([
    {
        name: "Anon",
        age: 32,
        status: true,
        id: 1
    },
    {
        name: "Ali",
        age: 21,
        status: false,
        id: 2
    },
    {
        name: "Alijon",
        age: 23,
        status: true,
        id: 3
    },
]
);

export const deleteAtom1 = atom(
    null,
    (get, set, id) => {
        const list = get(info);
        const del = list.filter((e) => e.id != id)
        set(info, del);
    }
)

export const addAtom1 = atom(
  null, 
  (get, set, payload) => {
    const { name, age } = payload;
    const newUser = { 
      age: parseInt(age, 10),  
      name: name.trim(),       
      status: false 
    };
    set(info, [...get(info), newUser]); 
  }
);

export const editInfo = atom(null, (get, set, updatePayload) => {
    const { id, ...updates } = updatePayload;
    const list = get(info);
    const updated = list.map((item) => {
        if (item.id == id) {
            return { ...item, ...updates };
        }
        return item;
    });
    set(info, updated);
});

export const searchTerm = atom('');
export const statusFilter = atom('all');

export const filteredInfo = atom((get) => {
    const list = get(info); 
    const term = get(searchTerm).toLowerCase(); 
    const filterStatus = get(statusFilter); 

    return list.filter((item) => {
        
        const matchesSearch = term == '' || item.name.toLowerCase().includes(term);
        
        let matchesStatus = true;
        if (filterStatus != 'all') {
            const targetStatus = filterStatus == 'true'; 
            matchesStatus = item.status == targetStatus;
        }
        
        return matchesSearch && matchesStatus;
    });
});