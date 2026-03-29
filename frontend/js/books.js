import { apiRequest } from './api.js';

async function loadBooks() {
    try {
        const books = await apiRequest('books/');
        const container = document.querySelector('.content-area div[style*="grid"]');
        if (!container) return;

        container.innerHTML = '';

        books.forEach((book) => {
            const card = `
                <div class="user-card-detail" style="margin: 0; padding: 20px;">
                    <img src="${book.image || 'https://via.placeholder.com/254x390'}" 
                         alt="${book.name}" 
                         style="width: 100%; height: 250px; object-fit: cover; border-radius: 4px;">
                    <h3 style="font-size: 18px; margin: 15px 0 5px;">${book.name}</h3>
                    <p style="margin-bottom: 5px;">Ціна: <strong>${book.price} грн</strong></p>
                    <p style="font-size: 12px; color: #666;">${book.publisher_name}</p>
                    <a href="user-detail.html?id=${book.book_id}" class="btn-primary" style="display: flex; margin-top: 15px;">Деталі</a>
                </div>`;
            container.insertAdjacentHTML('beforeend', card);
        });
    } catch (e) {
        // eslint-disable-next-line no-empty
    }
}

document.addEventListener('DOMContentLoaded', loadBooks);