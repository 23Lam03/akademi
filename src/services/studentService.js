import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

const getAll = () => storage.get('students') || [];
const getById = (id) => getAll().find(s => s.id === id);
const create = (data) => {
  const students = getAll();
  const newStudent = { ...data, id: generateId(), createdAt: new Date().toISOString() };
  students.push(newStudent);
  storage.set('students', students);
  return newStudent;
};
const update = (id, data) => {
  const students = getAll().map(s => s.id === id ? { ...s, ...data, updatedAt: new Date().toISOString() } : s);
  storage.set('students', students);
  return students.find(s => s.id === id);
};
const remove = (id) => {
  const students = getAll().filter(s => s.id !== id);
  storage.set('students', students);
};
const search = (query) => getAll().filter(s => s.fullName.toLowerCase().includes(query.toLowerCase()));

export const studentService = { getAll, getById, create, update, remove, search };
