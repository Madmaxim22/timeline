/**
 * Класс для отображения ленты постов
 */
export class BoardView {
  /**
   * Создает новый экземпляр BoardView
   * @param {HTMLElement} container - HTML элемент, в котором будет отображаться лента
   */
  constructor() {
    this.container = document.getElementById('timeline');
    this.posts = [];
  }

  /**
   * Очищает контейнер
   */
  clear() {
    this.container.innerHTML = '';
  }

  /**
   * Отображает список постов
   * @param {Array} posts - Массив постов для отображения
   */
  render(posts) {
    this.posts = posts;
    this.clear();

    posts.forEach((post) => {
      const postElement = this.createPostElement(post);
      this.container.prepend(postElement);
    });
  }

  /**
   * Создает HTML элемент для поста
   * @param {Post} post - Пост для отображения
   * @returns {HTMLElement} HTML элемент поста
   */
  createPostElement(post) {
    // Контент поста в зависимости от типа
    let contentHtml = '';
    switch (post.type) {
    case 'text':
      contentHtml = post.content;
      break;
    case 'audio':
      contentHtml = `
          <audio controls>
            <source src="${post.content}" type="audio/mpeg">
          </audio>
        `;
      break;
    case 'video':
      contentHtml = `
          <video controls>
            <source src="${post.content}" type="video/mp4">
          </video>
        `;
      break;
    default:
      contentHtml = post.content;
      break;
    }

    const postHtml = `
      <div class="post" data-id="${post.id}">
        <div class="post-header">
          <span class="post-type">${this.getPostTypeIcon(post.type)}</span>
          <span class="post-time">${post.timestamp.toLocaleString()}</span>
        </div>
        <div class="post-content">${contentHtml}</div>
        <div class="post-location">Координаты: ${post.latitude.toFixed(5)}, 
        ${post.longitude.toFixed(5)}</div>
      </div>
    `;

    // Создаем элемент из HTML строки
    const template = document.createElement('template');
    template.innerHTML = postHtml.trim();
    return template.content.firstElementChild;
  }

  /**
   * Возвращает иконку для типа поста
   * @param {string} type - Тип поста
   * @returns {string} Символ иконки
   */
  getPostTypeIcon(type) {
    switch (type) {
    case 'text':
      return '📝';
    case 'audio':
      return '🎵';
    case 'video':
      return '🎬';
    default:
      return '📄';
    }
  }
}
