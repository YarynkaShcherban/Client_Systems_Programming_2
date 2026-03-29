import { apiRequest } from './api.js';

const form = document.getElementById('create-user-form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            // Метод POST створить новий запис у таблиці Client
            await apiRequest('clients/', 'POST', data);
            window.location.href = 'users.html';
        } catch (err) {
            window.alert('Помилка при створенні клієнта');
        }
    });
}