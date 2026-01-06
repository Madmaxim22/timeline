import { PostManager } from './PostManager.js';
import { BoardView } from './BoardView.js';
import { GeolocationService } from './GeolocationService.js';
import { ModalManager } from './ModalManager.js';

/**
 * Основной класс приложения Timeline
 */
export class TimelineApp {
  /**
   * Создает новый экземпляр приложения
   */
  constructor() {
    this.postManager = new PostManager();
    this.boardView = new BoardView();
    this.modalManager = new ModalManager();

    this.input = document.getElementById('post-input');
    this.submitButton = document.getElementById('post-submit');

    this.init();
  }

  /**
   * Инициализирует приложение
   */
  init() {
    this.submitButton.addEventListener('click', () => this.handlePostSubmit());
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handlePostSubmit();
      }
    });
  }

  /**
   * Обрабатывает отправку нового поста
   */
  async handlePostSubmit() {
    const content = this.input.value.trim();
    if (!content) return;

    try {
      // Пытаемся получить геолокацию пользователя
      let coordinates;
      try {
        coordinates = await GeolocationService.getCurrentPosition();
      } catch (error) {
        // Если не удалось получить геолокацию, запрашиваем ввод вручную
        coordinates = await this.requestManualCoordinates();
      }

      // Добавляем текстовый пост
      this.postManager.addTextPost(
        content,
        coordinates.latitude,
        coordinates.longitude
      );

      // Очищаем поле ввода
      this.input.value = '';

      // Обновляем отображение
      this.renderPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  }

  /**
   * Запрашивает ручной ввод координат с помощью модального окна
   * @returns {Promise<{latitude: number, longitude: number}>} Объект с координатами
   */
  requestManualCoordinates() {
    return new Promise((resolve, reject) => {
      // Устанавливаем обработчик подтверждения для модального окна
      this.modalManager.setOnConfirm((coordinates) => {
        resolve(coordinates);
      });

      // Открываем модальное окно
      this.modalManager.open();
    });
  }

  /**
   * Отображает посты
   */
  renderPosts() {
    const posts = this.postManager.getAllPosts();
    this.boardView.render(posts);
  }
}
