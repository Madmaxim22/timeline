/**
 * Класс для работы с аудиозаписью
 */
import { MediaRecorderBase } from './MediaRecorderBase.js';

export class AudioRecorder extends MediaRecorderBase {
  /**
   * Создает новый экземпляр AudioRecorder
   */
  constructor() {
    super({ audio: true }, 'audio/mpeg');
  }
}
