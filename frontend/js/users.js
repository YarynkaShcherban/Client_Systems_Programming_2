import { apiRequest } from './api.js';

async function loadUsers() {
    try {
        const clients = await apiRequest('clients/');
        const tbody = document.querySelector('.user-table tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        clients.forEach((client) => {
            const row = `
                <tr>
                    <td data-label="Логін">${client.first_name} ${client.last_name}</td>
                    <td data-label="Роль">
                        <span class="role-badge role-badge-regular">Клієнт</span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <a href="user-detail.html?id=${client.client_id}" class="btn-primary">Деталі</a>
                            <button class="btn-danger delete-btn" data-id="${client.client_id}">Видалити</button>
                        </div>
                    </td>
                </tr>`;
            tbody.insertAdjacentHTML('beforeend', row);
        });

        document.querySelectorAll('.delete-btn').forEach((btn) => {
            btn.addEventListener('click', async (e) => {
                const { id } = e.target.dataset;
                if (window.confirm('Видалити користувача?')) {
                    await apiRequest(`clients/${id}/`, 'DELETE');
                    loadUsers();
                }
            });
        });
    } catch (e) {
        // eslint-disable-next-line no-empty
    }
}

document.addEventListener('DOMContentLoaded', loadUsers);