/**
 * Базовый класс для работы с записью медиа
 */
export class MediaRecorderBase {
  /**
   * Создает новый экземпляр MediaRecorderBase
   * @param {Object} mediaOptions - Опции для getUserMedia
   * @param {string} blobType - Тип создаваемого Blob
   */
  constructor(mediaOptions, blobType) {
    this.mediaOptions = mediaOptions;
    this.blobType = blobType;
    this.mediaRecorder = null;
    this.chunks = [];
    this.stream = null;
    this.isRecording = false;
    this.onRecordingComplete = null;
    this.onRecordingCancel = null;
  }

  /**
   * Начинает запись медиа
   * @returns {Promise<void>}
   */
  async startRecording() {
    try {
      // Запрашиваем доступ к медиа-устройствам
      this.stream = await navigator.mediaDevices.getUserMedia(
        this.mediaOptions
      );

      // Создаем MediaRecorder
      this.mediaRecorder = new MediaRecorder(this.stream);
      this.chunks = [];

      // Слушаем данные медиа
      this.mediaRecorder.addEventListener('dataavailable', (event) => {
        if (event.data.size > 0) {
          this.chunks.push(event.data);
        }
      });

      // Начинаем запись
      this.mediaRecorder.start();
      this.isRecording = true;

      // Останавливаем запись, когда она завершится
      this.mediaRecorder.addEventListener('stop', () => {
        // Останавливаем все треки
        if (this.stream) {
          this.stream.getTracks().forEach((track) => track.stop());
        }
        this.isRecording = false;
      });

      return Promise.resolve();
    } catch (error) {
      let errorMessage =
        'Не удалось получить доступ к медиа-устройствам. Пожалуйста, разрешите доступ в настройках браузера.';

      // Более конкретное сообщение об ошибке в зависимости от типа медиа
      if (this.mediaOptions.video && this.mediaOptions.audio) {
        errorMessage =
          `Не удалось получить доступ к камере и микрофону. 
          Пожалуйста, разрешите доступ к камере и микрофону в настройках браузера.`;
      } else if (this.mediaOptions.video) {
        errorMessage =
          `Не удалось получить доступ к камере. 
          Пожалуйста, разрешите доступ к камере в настройках браузера.`;
      } else if (this.mediaOptions.audio) {
        errorMessage =
          `Не удалось получить доступ к микрофону. 
          Пожалуйста, разрешите доступ к микрофону в настройках браузера.`;
      }

      return Promise.reject(new Error(errorMessage));
    }
  }

  /**
   * Останавливает запись медиа
   * @returns {Promise<Blob>} Обещание с Blob медиазаписи
   */
  stopRecording() {
    return new Promise((resolve, reject) => {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.addEventListener('stop', () => {
          // Создаем Blob из медиа данных
          const mediaBlob = new Blob(this.chunks, { type: this.blobType });
          resolve(mediaBlob);
        });

        this.mediaRecorder.stop();
      } else {
        reject(new Error('Нет активной записи для остановки'));
      }
    });
  }

  /**
   * Отменяет запись медиа
   */
  cancelRecording() {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }

    // Останавливаем все треки
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }

    this.isRecording = false;

    if (this.onRecordingCancel) {
      this.onRecordingCancel();
    }
  }

  /**
   * Проверяет, идет ли сейчас запись
   * @returns {boolean} true, если идет запись
   */
  isCurrentlyRecording() {
    return this.isRecording;
  }

  /**
   * Устанавливает обработчик завершения записи
   * @param {function} callback - функция, вызываемая при завершении записи
   */
  setOnRecordingComplete(callback) {
    this.onRecordingComplete = callback;
  }

  /**
   * Устанавливает обработчик отмены записи
   * @param {function} callback - функция, вызываемая при отмене записи
   */
  setOnRecordingCancel(callback) {
    this.onRecordingCancel = callback;
  }

  /**
   * Возвращает поток медиа для отображения превью (если применимо)
   * @returns {MediaStream} Поток медиа
   */
  getMediaStream() {
    return this.stream;
  }
}
