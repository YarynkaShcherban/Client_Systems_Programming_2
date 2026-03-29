import { apiRequest } from './api.js';

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

async function fillForm() {
    if (!id) return;
    try {
        const client = await apiRequest(`clients/${id}/`);
        // Автоматично заповнюємо всі поля форми даними з бази
        document.querySelector('input[name="first_name"]').value = client.first_name;
        document.querySelector('input[name="last_name"]').value = client.last_name;
        document.querySelector('input[name="email"]').value = client.email;
        document.querySelector('input[name="phone"]').value = client.phone;
    } catch (e) {
        // eslint-disable-next-line no-empty
    }
}

const form = document.getElementById('edit-user-form');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        // Створюємо об'єкт із даними для відправки
        const data = Object.fromEntries(formData.entries());

        try {
            // Використовуємо PATCH для часткового оновлення
            await apiRequest(`clients/${id}/`, 'PATCH', data);
            window.location.href = 'users.html'; // Повертаємось до списку
        } catch (err) {
            window.alert('Не вдалося оновити дані');
        }
    });
}

document.addEventListener('DOMContentLoaded', fillForm);