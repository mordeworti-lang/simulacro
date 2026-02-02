import { api } from '../../api.js';

export class StudentsService {
    async getAll() {
        try {
            return await api.getAll('students');
        } catch (error) {
            throw error;
        }
    }

    async getById(id) {
        try {
            return await api.getById('students', id);
        } catch (error) {
            throw error;
        }
    }

    async create(studentData) {
        try {
            const student = {
                ...studentData,
                avatar: studentData.avatar || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`
            };
            return await api.create('students', student);
        } catch (error) {
            throw error;
        }
    }

    async update(id, studentData) {
        try {
            return await api.update('students', id, studentData);
        } catch (error) {
            throw error;
        }
    }

    async delete(id) {
        try {
            return await api.remove('students', id);
        } catch (error) {
            throw error;
        }
    }

    async search(query) {
        try {
            const students = await this.getAll();
            return students.filter(student => 
                student.name.toLowerCase().includes(query.toLowerCase()) ||
                student.email.toLowerCase().includes(query.toLowerCase()) ||
                student.enrollNumber.includes(query)
            );
        } catch (error) {
            throw error;
        }
    }
}

export const studentsService = new StudentsService();