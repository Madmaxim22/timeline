import { PostManager } from './PostManager.js';
import { BoardView } from './BoardView.js';
import { GeolocationService } from './GeolocationService.js';
import { ModalManager } from './ModalManager.js';
import { AudioRecorder } from './AudioRecorder.js';
import { RecordingTimer } from './RecordingTimer.js';
import { ToastNotificationsManager } from './ToastNotificationsManager.js';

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
    this.audioRecorder = new AudioRecorder();
    this.recordingTimerInstance = new RecordingTimer();

    this.input = document.getElementById('post-input');
    this.submitButton = document.getElementById('post-submit');
    this.micIcon = document.getElementById('mic-icon');
    this.cameraIcon = document.getElementById('camera-icon');
    this.recordingControls = document.querySelector('.recording-controls');
    this.confirmRecordingBtn = document.getElementById('confirm-recording');
    this.cancelRecordingBtn = document.getElementById('cancel-recording');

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

    // Добавляем обработчики для аудиозаписи
    if (this.micIcon) {
      this.micIcon.addEventListener('click', () => this.startAudioRecording());
    }

    // Добавляем обработчики для видеозаписи
    if (this.cameraIcon) {
      this.cameraIcon.addEventListener('click', () =>
        this.startVideoRecording()
      );
    }

    if (this.confirmRecordingBtn) {
      this.confirmRecordingBtn.addEventListener('click', () =>
        this.stopAudioRecording()
      );
    }

    if (this.cancelRecordingBtn) {
      this.cancelRecordingBtn.addEventListener('click', () =>
        this.cancelAudioRecording()
      );
    }
  }

  /**
   * Начинает запись аудио
   */
  async startAudioRecording() {
    try {
      // Начинаем запись
      await this.audioRecorder.startRecording();

      // Показываем элементы управления записью
      this.showRecordingControls();

      // Запускаем таймер
      this.recordingTimerInstance.start();
    } catch (error) {
      console.error('Ошибка при доступе к микрофону:', error);
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Начинает запись видео
   */
  async startVideoRecording() {
    try {
      // Запрашиваем доступ к камере
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      // Останавливаем все треки, так как мы только проверяем доступ
      stream.getTracks().forEach((track) => track.stop());

      ToastNotificationsManager.showToastNotifications(
        'Функция видеозаписи в разработке',
        'info'
      );
    } catch (error) {
      console.error('Ошибка при доступе к камере:', error);
      ToastNotificationsManager.showToastNotifications(
        'Не удалось получить доступ к камере. Пожалуйста, разрешите доступ к камере в настройках браузера.',
        'error'
      );
    }
  }

  /**
   * Останавливает запись аудио
   */
  async stopAudioRecording() {
    try {
      // Останавливаем запись и получаем аудио данные
      const audioBlob = await this.audioRecorder.stopRecording();

      // Останавливаем таймер
      this.recordingTimerInstance.stop();

      // Скрываем элементы управления записью
      this.hideRecordingControls();

      // Возвращаем иконки
      this.showInputIcons();

      // Обрабатываем аудио данные
      await this.processAudioRecording(audioBlob);
    } catch (error) {
      console.error('Ошибка при остановке записи:', error);
    }
  }

  /**
   * Отменяет запись аудио
   */
  cancelAudioRecording() {
    // Отменяем запись
    this.audioRecorder.cancelRecording();

    // Останавливаем таймер
    this.recordingTimerInstance.stop();

    // Скрываем элементы управления записью
    this.hideRecordingControls();

    // Возвращаем иконки
    this.showInputIcons();
  }

  /**
   * Обрабатывает записанное аудио
   * @param {Blob} audioBlob - Blob с аудиоданными
   */
  async processAudioRecording(audioBlob) {
    try {
      // Создаем URL для аудио
      const audioUrl = URL.createObjectURL(audioBlob);

      // Пытаемся получить геолокацию пользователя
      let coordinates;
      try {
        coordinates = await GeolocationService.getCurrentPosition();
      } catch (error) {
        // Если не удалось получить геолокацию, запрашиваем ввод вручную
        coordinates = await this.requestManualCoordinates();
      }

      // Добавляем аудио пост
      this.postManager.addAudioPost(
        audioUrl,
        coordinates.latitude,
        coordinates.longitude
      );

      // Обновляем отображение
      this.renderPosts();
    } catch (error) {
      console.error('Ошибка при обработке аудиозаписи:', error);
    }
  }

  /**
   * Показывает элементы управления записью
   */
  showRecordingControls() {
    const inputControlsBottom = document.querySelector(
      '.input-controls-bottom'
    );

    if (this.recordingControls && inputControlsBottom) {
      // Заменяем input-controls-bottom на recording-controls
      inputControlsBottom.style.display = 'none';
      this.recordingControls.style.display = 'flex';
    }

    if (this.micIcon) {
      this.micIcon.style.display = 'none';
    }

    if (this.cameraIcon) {
      this.cameraIcon.style.display = 'none';
    }

    if (this.submitButton) {
      this.submitButton.style.display = 'none';
    }
  }

  /**
   * Скрывает элементы управления записью
   */
  hideRecordingControls() {
    const inputControlsBottom = document.querySelector(
      '.input-controls-bottom'
    );

    if (this.recordingControls) {
      this.recordingControls.style.display = 'none';
    }

    if (inputControlsBottom) {
      inputControlsBottom.style.display = 'flex';
    }
  }

  /**
   * Показывает иконки ввода
   */
  showInputIcons() {
    this.micIcon.style.display = 'inline';
    this.cameraIcon.style.display = 'inline';
    this.submitButton.style.display = 'block';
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
