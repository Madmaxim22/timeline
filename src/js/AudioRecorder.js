/**
 * Класс для работы с аудиозаписью
 */
export class AudioRecorder {
  /**
   * Создает новый экземпляр AudioRecorder
   */
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.stream = null;
    this.isRecording = false;
    this.onRecordingComplete = null;
    this.onRecordingCancel = null;
  }

  /**
   * Начинает запись аудио
   * @returns {Promise<void>}
   */
  async startRecording() {
    try {
      // Запрашиваем доступ к микрофону
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Создаем MediaRecorder
      this.mediaRecorder = new MediaRecorder(this.stream);
      this.audioChunks = [];

      // Слушаем данные аудио
      this.mediaRecorder.addEventListener('dataavailable', (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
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
      console.error('Ошибка при доступе к микрофону:', error);
      return Promise.reject(
        new Error(
          'Не удалось получить доступ к микрофону. Пожалуйста, разрешите доступ к микрофону в настройках браузера.'
        )
      );
    }
  }

  /**
   * Останавливает запись аудио
   * @returns {Promise<Blob>} Обещание с Blob аудиозаписи
   */
  stopRecording() {
    return new Promise((resolve, reject) => {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.addEventListener('stop', () => {
          // Создаем Blob из аудио данных
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/mpeg' });
          resolve(audioBlob);
        });

        this.mediaRecorder.stop();
      } else {
        reject(new Error('Нет активной записи для остановки'));
      }
    });
  }

  /**
   * Отменяет запись аудио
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
}
