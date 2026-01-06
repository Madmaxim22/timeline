import { Post } from './model/Post.js';
import { PostStorage } from './model/PostStorage.js';
import { v4 as uuidv4 } from 'uuid';

/**
 * Менеджер постов для приложения Timeline
 */
export class PostManager {
  /**
   * Создает новый PostManager
   */
  constructor() {
    this.storage = new PostStorage();
  }

  /**
   * Добавляет новый текстовый пост
   * @param {string} content - Текст поста
   * @param {number} latitude - Широта
   * @param {number} longitude - Долгота
   * @returns {Post} Созданный пост
   */
  addTextPost(content, latitude, longitude) {
    const post = new Post(
      this.generateId(),
      'text',
      content,
      latitude,
      longitude
    );
    this.storage.addPost(post);
    return post;
  }

  /**
   * Добавляет новый аудио пост
   * @param {string} audioUrl - URL аудио файла
   * @param {number} latitude - Широта
   * @param {number} longitude - Долгота
   * @returns {Post} Созданный пост
   */
  addAudioPost(audioUrl, latitude, longitude) {
    const post = new Post(
      this.generateId(),
      'audio',
      audioUrl,
      latitude,
      longitude
    );
    this.storage.addPost(post);
    return post;
  }

  /**
   * Добавляет новый видео пост
   * @param {string} videoUrl - URL видео файла
   * @param {number} latitude - Широта
   * @param {number} longitude - Долгота
   * @returns {Post} Созданный пост
   */
  addVideoPost(videoUrl, latitude, longitude) {
    const post = new Post(
      this.generateId(),
      'video',
      videoUrl,
      latitude,
      longitude
    );
    this.storage.addPost(post);
    return post;
  }
  /**
   * Генерирует уникальный ID для поста
   * @returns {string} Уникальный ID
   */
  generateId() {
    return uuidv4();
  }

  /**
   * Получает все посты
   * @returns {Post[]} Массив постов
   */
  getAllPosts() {
    return this.storage.getAllPosts();
  }

  /**
   * Удаляет пост по ID
   * @param {string} id - ID поста для удаления
   */
  removePost(id) {
    this.storage.removePost(id);
  }
}
