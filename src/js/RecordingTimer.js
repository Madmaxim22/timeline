/**
 * Класс для управления таймером записи
 */
export class RecordingTimer {
  /**
   * Создает новый таймер записи
   */
  constructor() {
    this.timerElement = document.getElementById('recording-timer');
    this.startTime = null;
    this.interval = null;
  }

  /**
   * Запускает таймер записи
   */
  start() {
    this.startTime = new Date();
    this.interval = setInterval(() => {
      const currentTime = new Date();
      const elapsedTime = Math.floor((currentTime - this.startTime) / 1000);
      const minutes = Math.floor(elapsedTime / 60)
        .toString()
        .padStart(2, '0');
      const seconds = (elapsedTime % 60).toString().padStart(2, '0');

      if (this.timerElement) {
        this.timerElement.textContent = `${minutes}:${seconds}`;
      }
    }, 1000);
  }

  /**
   * Останавливает таймер записи
   */
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    if (this.timerElement) {
      this.timerElement.textContent = '00:00';
    }
  }
}
