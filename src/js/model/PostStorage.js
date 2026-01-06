/**
 * Класс для хранения и управления коллекцией постов
 */
export class PostStorage {
  /**
   * Создает новый экземпляр PostStorage
   */
  constructor() {
    this.posts = [];
  }

  /**
   * Добавляет пост в начало коллекции
   * @param {Post} post - Пост для добавления
   */
  addPost(post) {
    this.posts.push(post);
  }

  /**
   * Удаляет пост по ID
   * @param {string} id - ID поста для удаления
   */
  removePost(id) {
    const index = this.posts.findIndex((post) => post.id === id);
    if (index !== -1) {
      this.posts.splice(index, 1);
    }
  }

  /**
   * Получает все посты
   * @returns {Post[]} Массив всех постов
   */
  getAllPosts() {
    return this.posts;
  }

  /**
   * Находит пост по ID
   * @param {string} id - ID поста для поиска
   * @returns {Post|null} Найденный пост или null, если не найден
   */
  getPostById(id) {
    return this.posts.find((post) => post.id === id) || null;
  }

  /**
   * Очищает все посты
   */
  clear() {
    this.posts = [];
  }
}
