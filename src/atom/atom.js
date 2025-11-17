import { atom } from "jotai"
import axios from "axios"
// from db.json
// jotai
let url = "http://localhost:3000/data"

export const dataAtom = atom([]);

export const getAtom = atom(
    null,
    async (get,  set) => {
        try {
            let {data} = await axios.get(url);
            set(dataAtom, data)
        } catch (error) {
            console.error(error);
        }
    }
)
export const deleteAtom = atom(
    null,
    async(get, set, id) => {
        try {
            await axios.delete(`${url}/${id}`)
            set(dataAtom, get(dataAtom).filter((e) => e.id !== id))
        } catch (error) {
            console.error(error);
            
        }
    }
)
export const addAtom = atom(
    null, 
    async (get, set, newData) => {
        try {
            const { data: createdData } = await axios.post(url, newData);
            set(dataAtom, [...get(dataAtom), createdData]);
        } catch (error) {
            console.error(error);
        }
    }
);
export const editAtom = atom(
  null,
  async (get, set, id, updatedData) => {
    try {
      const { data } = await axios.put(`${url}/${id}`, updatedData);
      set(dataAtom, get(dataAtom).map((e) => (e.id === data.id ? data : e)));
    } catch (error) {
      console.error(error);
    }
  }
);
export const itemAtom = atom(null);

export const getByIdAtom = atom(
  null,
  async (get, set, id) => {
    try {
      const { data } = await axios.get(`${url}/${id}`);
      set(itemAtom, data);
    } catch (error) {
      console.error(error);
      set(itemAtom, null);
    }
  }
);