import { PostManager } from './PostManager.js';
import { PostView } from './PostView.js';
import { GeolocationService } from './GeolocationService.js';
import { ModalManager } from './ModalManager.js';
import { AudioRecorder } from './media/AudioRecorder.js';
import { VideoRecorder } from './media/VideoRecorder.js';
import { RecordingTimer } from './RecordingTimer.js';
import { ToastNotificationsManager } from './ToastNotificationsManager.js';
import { DOMManager } from './DOMManager.js';

/**
 * Основной класс приложения Timeline
 */
export class TimelineApp {
  /**
   * Создает новый экземпляр приложения
   */
  constructor() {
    this.postManager = new PostManager();
    this.postView = new PostView();
    this.modalManager = new ModalManager();
    this.audioRecorder = new AudioRecorder();
    this.videoRecorder = new VideoRecorder();
    this.recordingTimerInstance = new RecordingTimer();
    this.domManager = new DOMManager();

    this.init();
  }

  /**
   * Инициализирует приложение
   */
  init() {
    const {
      input,
      submitButton,
      micIcon,
      cameraIcon,
      confirmRecordingBtn,
      cancelRecordingBtn,
    } = this.domManager.getInputControls();

    submitButton.addEventListener('click', () => this.handlePostSubmit());
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handlePostSubmit();
      }
    });

    // Добавляем обработчики для аудиозаписи
    if (micIcon) {
      micIcon.addEventListener('click', () => this.startAudioRecording());
    }

    // Добавляем обработчики для видеозаписи
    if (cameraIcon) {
      cameraIcon.addEventListener('click', () => this.startVideoRecording());
    }

    if (confirmRecordingBtn) {
      confirmRecordingBtn.addEventListener('click', () =>
        this.stopAudioRecording()
      );
    }

    if (cancelRecordingBtn) {
      cancelRecordingBtn.addEventListener('click', () =>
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
      this.domManager.showRecordingControls();

      // Запускаем таймер
      this.recordingTimerInstance.start();
    } catch (error) {
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Начинает запись видео
   */
  async startVideoRecording() {
    try {
      // Начинаем запись
      await this.videoRecorder.startRecording();

      // Показываем элементы управления записью
      this.domManager.showRecordingControls();

      // Запускаем таймер
      this.recordingTimerInstance.start();

      // Показываем превью видео
      this.showVideoPreview();
    } catch (error) {
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Останавливает запись аудио или видео
   */
  async stopAudioRecording() {
    try {
      let recordingResult = null;

      // Проверяем, какая запись активна - аудио или видео
      if (this.audioRecorder.isCurrentlyRecording()) {
        // Останавливаем аудиозапись и получаем данные
        const audioBlob = await this.audioRecorder.stopRecording();
        recordingResult = {
          type: 'audio',
          data: audioBlob,
          processor: this.processAudioRecording.bind(this),
        };
      } else if (this.videoRecorder.isCurrentlyRecording()) {
        // Останавливаем видеозапись и получаем данные
        const videoBlob = await this.videoRecorder.stopRecording();
        recordingResult = {
          type: 'video',
          data: videoBlob,
          processor: this.processVideoRecording.bind(this),
        };
      } else {
        // Нет активной записи
        ToastNotificationsManager.showToastNotifications(
          'Нет активной записи для остановки',
          'warning'
        );
        return;
      }

      // Обрабатываем записанные данные
      if (recordingResult) {
        await recordingResult.processor(recordingResult.data);
      }

      // Останавливаем таймер
      this.recordingTimerInstance.stop();

      // Скрываем элементы управления записью
      this.domManager.hideRecordingControls();

      // Возвращаем иконки
      this.showInputIcons();
    } catch (error) {
      // Останавливаем таймер и восстанавливаем UI при ошибке
      this.recordingTimerInstance.stop();
      this.domManager.hideRecordingControls();
      this.showInputIcons();

      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Отменяет запись аудио
   */
  cancelAudioRecording() {
    // Проверяем, какая запись активна - аудио или видео
    if (this.audioRecorder.isCurrentlyRecording()) {
      // Отменяем аудиозапись
      this.audioRecorder.cancelRecording();
    } else if (this.videoRecorder.isCurrentlyRecording()) {
      // Отменяем видеозапись
      this.videoRecorder.cancelRecording();
    }

    // Останавливаем таймер
    this.recordingTimerInstance.stop();

    // Скрываем элементы управления записью
    this.domManager.hideRecordingControls();

    // Возвращаем иконки
    this.showInputIcons();
  }

  /**
   * Обрабатывает отправку нового поста
   */
  async handlePostSubmit() {
    const { input } = this.domManager.getInputControls();
    const content = this.domManager.getInputValue(input).trim();
    if (!content) return;

    try {
      // Получаем координаты пользователя
      const coordinates = await this.getUserCoordinates();

      // Добавляем текстовый пост
      this.postManager.addTextPost(
        content,
        coordinates.latitude,
        coordinates.longitude
      );

      // Очищаем поле ввода
      this.domManager.setInputValue(input, '');

      // Обновляем отображение
      this.renderPosts();
    } catch (error) {
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Обрабатывает записанное аудио
   * @param {Blob} audioBlob - Blob с аудиоданными
   */
  async processAudioRecording(audioBlob) {
    try {
      // Создаем URL для аудио
      const audioUrl = URL.createObjectURL(audioBlob);

      // Получаем координаты пользователя
      const coordinates = await this.getUserCoordinates();

      // Добавляем аудио пост
      this.postManager.addAudioPost(
        audioUrl,
        coordinates.latitude,
        coordinates.longitude
      );

      // Обновляем отображение
      this.renderPosts();
    } catch (error) {
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Обрабатывает записанное видео
   * @param {Blob} videoBlob - Blob с видеоданными
   */
  async processVideoRecording(videoBlob) {
    try {
      // Создаем URL для видео
      const videoUrl = URL.createObjectURL(videoBlob);

      // Получаем координаты пользователя
      const coordinates = await this.getUserCoordinates();

      // Добавляем видео пост
      this.postManager.addVideoPost(
        videoUrl,
        coordinates.latitude,
        coordinates.longitude
      );

      // Обновляем отображение
      this.renderPosts();
    } catch (error) {
      ToastNotificationsManager.showToastNotifications(error.message, 'error');
    }
  }

  /**
   * Отображает посты
   */
  renderPosts() {
    const posts = this.postManager.getAllPosts();
    this.postView.render(posts);
  }

  /**
   * Показывает превью видео во время записи
   */
  showVideoPreview() {
    // Получаем поток видео
    const videoStream = this.videoRecorder.getVideoStream();

    if (videoStream) {
      this.domManager.showVideoPreview(videoStream);
    }
  }

  /**
   * Показывает иконки ввода
   */
  showInputIcons() {
    const { micIcon, cameraIcon, submitButton } =
      this.domManager.getInputControls();
    this.domManager.showElementInline(micIcon);
    this.domManager.showElementInline(cameraIcon);
    this.domManager.showElement(submitButton);
  }

  /**
   * Получает координаты пользователя, сначала пытаясь получить геолокацию,
   * а при неудаче запрашивая ввод вручную
   * @returns {Promise<{latitude: number, longitude: number}>} Объект с координатами
   */
  async getUserCoordinates() {
    try {
      // Пытаемся получить геолокацию пользователя
      return await GeolocationService.getCurrentPosition();
    } catch (error) {
      // Если не удалось получить геолокацию, запрашиваем ввод вручную
      return await this.requestManualCoordinates();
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
}
