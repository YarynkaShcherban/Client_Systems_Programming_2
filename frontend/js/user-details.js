import { apiRequest } from './api.js';

async function loadDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) return;

    try {
        const client = await apiRequest(`clients/${id}/`);
        const container = document.querySelector('.user-info');
        if (!container) return;

        container.innerHTML = `
            <div class="info-group">
                <strong>Ім'я:</strong>
                <span>${client.first_name}</span>
            </div>
            <div class="info-group">
                <strong>Прізвище:</strong>
                <span>${client.last_name}</span>
            </div>
            <div class="info-group">
                <strong>Електронна пошта:</strong>
                <span>${client.email}</span>
            </div>
            <div class="info-group">
                <strong>Номер телефону:</strong>
                <span>${client.phone}</span>
            </div>
        `;

        const editLink = document.getElementById('edit-link');
        if (editLink) {
            editLink.href = `edit-user.html?id=${id}`;
        }
    } catch (e) {
        // eslint-disable-next-line no-empty
    }
}

document.addEventListener('DOMContentLoaded', loadDetails);