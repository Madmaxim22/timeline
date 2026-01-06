import { GeolocationService } from './GeolocationService.js';

/**
 * Класс для управления модальным окном ввода координат
 */
export class ModalManager {
  /**
   * Конструктор класса ModalManager
   */
  constructor() {
    this.modal = document.getElementById('coordinates-modal');
    this.coordinatesInput = this.modal.querySelector('#coordinates-input');
    this.errorElement = this.modal.querySelector('#coordinates-error');
    this.submitButton = this.modal.querySelector('#coordinates-submit');
    this.closeButton = this.modal.querySelector('.close-btn');

    this.onConfirm = null;

    this.initEventListeners();
  }

  /**
   * Инициализирует обработчики событий
   */
  initEventListeners() {
    // Закрытие модального окна по кнопке
    this.closeButton.addEventListener('click', () => {
      this.close();
    });

    // Закрытие модального окна по клику вне его области
    this.modal.addEventListener('click', (event) => {
      if (event.target === this.modal) {
        this.close();
      }
    });

    // Обработка нажатия клавиши Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });

    // Обработка подтверждения ввода координат
    this.submitButton.addEventListener('click', () => {
      this.handleConfirm();
    });

    // Обработка нажатия Enter в поле ввода
    this.coordinatesInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.handleConfirm();
      }
    });
  }

  /**
   * Открывает модальное окно
   */
  open() {
    this.clearError();
    this.coordinatesInput.value = '';
    this.modal.style.display = 'flex';
    this.coordinatesInput.focus();
  }

  /**
   * Закрывает модальное окно
   */
  close() {
    this.modal.style.display = 'none';
    this.clearError();
  }

  /**
   * Проверяет, открыто ли модальное окно
   * @returns {boolean} - true, если модальное окно открыто
   */
  isOpen() {
    return this.modal.style.display !== 'none';
  }

  /**
   * Устанавливает обработчик подтверждения ввода координат
   * @param {function} callback - функция, вызываемая при подтверждении
   */
  setOnConfirm(callback) {
    this.onConfirm = callback;
  }

  /**
   * Обрабатывает подтверждение ввода координат
   */
  handleConfirm() {
    const coordinates = this.coordinatesInput.value.trim();

    if (!coordinates) {
      this.showError('Пожалуйста, введите координаты');
      return;
    }

    try {
      // Используем метод parseCoordinates из GeolocationService для проверки и парсинга координат
      const parsedCoords = GeolocationService.parseCoordinates(coordinates);

      // Вызов обработчика подтверждения с координатами
      if (this.onConfirm) {
        this.onConfirm(parsedCoords);
      }

      this.close();
    } catch (error) {
      this.showError(error.message);
    }
  }

  /**
   * Показывает сообщение об ошибке
   * @param {string} message - текст ошибки
   */
  showError(message) {
    if (this.errorElement) {
      this.errorElement.textContent = message;
      this.errorElement.style.display = 'block';
    }
  }

  /**
   * Очищает сообщение об ошибке
   */
  clearError() {
    if (this.errorElement) {
      this.errorElement.textContent = '';
      this.errorElement.style.display = 'none';
    }
  }
}
