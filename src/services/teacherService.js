import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

const getAll = () => storage.get('teachers') || [];
const getById = (id) => getAll().find(t => t.id === id);
const create = (data) => {
  const teachers = getAll();
  const newTeacher = { ...data, id: generateId(), createdAt: new Date().toISOString() };
  teachers.push(newTeacher);
  storage.set('teachers', teachers);
  return newTeacher;
};
const update = (id, data) => {
  const teachers = getAll().map(t => t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t);
  storage.set('teachers', teachers);
  return teachers.find(t => t.id === id);
};
const remove = (id) => {
  const teachers = getAll().filter(t => t.id !== id);
  storage.set('teachers', teachers);
};
const search = (query) => getAll().filter(t => t.fullName.toLowerCase().includes(query.toLowerCase()));

export const teacherService = { getAll, getById, create, update, remove, search };
