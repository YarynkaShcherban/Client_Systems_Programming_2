import { apiRequest } from './api.js';

const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            // Тут ми імітуємо вхід/реєстрацію через API клієнтів
            // У реальному проекті тут був би endpoint /api/token/
            await apiRequest('clients/', 'POST', {
                first_name: data.username || data.login,
                last_name: 'User',
                email: `${data.username || data.login}@example.com`,
                phone: Math.floor(Math.random() * 1000000).toString(),
            });
            window.location.href = 'index.html';
        } catch (err) {
            window.alert('Помилка авторизації');
        }
    });
}