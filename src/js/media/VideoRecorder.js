/**
 * Класс для работы с видеозаписью
 */
import { MediaRecorderBase } from './MediaRecorderBase.js';

export class VideoRecorder extends MediaRecorderBase {
  /**
   * Создает новый экземпляр VideoRecorder
   */
  constructor() {
    super({
      video: true, audio: true
    }, 'video/webm');
  }

  /**
   * Возвращает поток видео для отображения превью
   * @returns {MediaStream} Поток видео
   */
  getVideoStream() {
    return this.getMediaStream();
  }
}
