/**
 * Модель поста для приложения Timeline
 */
export class Post {
  /**
   * Создает новый пост
   * @param {string} id - Уникальный идентификатор поста
   * @param {string} type - Тип поста ('text', 'audio', 'video')
   * @param {string} content - Содержимое поста
   * @param {number} latitude - Широта
   * @param {number} longitude - Долгота
   * @param {Date} timestamp - Время создания поста
   */
  constructor(id, type, content, latitude, longitude, timestamp = new Date()) {
    this.id = id;
    this.type = type;
    this.content = content;
    this.latitude = latitude;
    this.longitude = longitude;
    this.timestamp = timestamp;
  }
}
