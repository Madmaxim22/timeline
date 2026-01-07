/**
 * Класс для управления DOM элементами
 */
export class DOMManager {
  /**
   * Создает экземпляр DOMManager
   */
  constructor() {
    // Основные элементы
    this.input = document.getElementById('post-input');
    this.submitButton = document.getElementById('post-submit');
    this.micIcon = document.getElementById('mic-icon');
    this.cameraIcon = document.getElementById('camera-icon');
    this.recordingControls = document.querySelector('.recording-controls');
    this.confirmRecordingBtn = document.getElementById('confirm-recording');
    this.cancelRecordingBtn = document.getElementById('cancel-recording');
  }

  /**
   * Показывает элемент
   * @param {HTMLElement} element - Элемент для показа
   */
  showElement(element) {
    if (element) {
      element.style.display = 'block';
    }
  }

  /**
   * Скрывает элемент
   * @param {HTMLElement} element - Элемент для скрытия
   */
  hideElement(element) {
    if (element) {
      element.style.display = 'none';
    }
  }

  /**
   * Показывает элемент как inline
   * @param {HTMLElement} element - Элемент для показа
   */
  showElementInline(element) {
    if (element) {
      element.style.display = 'inline';
    }
  }

  /**
   * Показывает элемент как flex
   * @param {HTMLElement} element - Элемент для показа
   */
  showElementFlex(element) {
    if (element) {
      element.style.display = 'flex';
    }
  }

  /**
   * Вставляет элемент перед другим элементом
   * @param {HTMLElement} newElement - Новый элемент
   * @param {HTMLElement} referenceElement - Ссылочный элемент
   */
  insertBefore(newElement, referenceElement) {
    if (newElement && referenceElement.parentNode) {
      referenceElement.parentNode.insertBefore(newElement, referenceElement);
    }
  }

  /**
   * Устанавливает значение атрибута srcObject для video элемента
   * @param {HTMLVideoElement} videoElement - Video элемент
   * @param {MediaStream} stream - Медиа поток
   */
  setVideoSrcObject(videoElement, stream) {
    if (videoElement) {
      videoElement.srcObject = stream;
    }
  }

  /**
   * Устанавливает значение поля ввода
   * @param {HTMLInputElement|HTMLTextAreaElement} inputElement - Элемент ввода
   * @param {string} value - Значение
   */
  setInputValue(inputElement, value) {
    if (inputElement) {
      inputElement.value = value;
    }
  }

  /**
   * Получает значение поля ввода
   * @param {HTMLInputElement|HTMLTextAreaElement} inputElement - Элемент ввода
   * @returns {string} Значение поля ввода
   */
  getInputValue(inputElement) {
    if (inputElement) {
      return inputElement.value;
    }
    return '';
  }

  /**
   * Получает элементы управления вводом
   * @returns {Object} Объект с элементами управления
   */
  getInputControls() {
    return {
      input: this.input,
      submitButton: this.submitButton,
      micIcon: this.micIcon,
      cameraIcon: this.cameraIcon,
      recordingControls: this.recordingControls,
      confirmRecordingBtn: this.confirmRecordingBtn,
      cancelRecordingBtn: this.cancelRecordingBtn,
    };
  }

  /**
   * Показывает элементы управления записью
   */
  showRecordingControls() {
    const inputControlsBottom = document.querySelector('.input-controls-bottom');

    if (this.recordingControls && inputControlsBottom) {
      // Заменяем input-controls-bottom на recording-controls
      this.hideElement(inputControlsBottom);
      this.showElementFlex(this.recordingControls);
    }

    if (this.micIcon) {
      this.hideElement(this.micIcon);
    }

    if (this.cameraIcon) {
      this.hideElement(this.cameraIcon);
    }

    if (this.submitButton) {
      this.hideElement(this.submitButton);
    }
  }

  /**
   * Скрывает элементы управления записью
   */
  hideRecordingControls() {
    const inputControlsBottom = document.querySelector('.input-controls-bottom');
    const postInput = document.getElementById('post-input');

    if (this.recordingControls) {
      this.hideElement(this.recordingControls);
    }

    if (inputControlsBottom) {
      this.showElementFlex(inputControlsBottom);
    }

    // Скрываем контейнер превью видео, если он существует
    const previewContainer = document.getElementById('video-preview-container');
    if (previewContainer) {
      this.hideElement(previewContainer);

      // Возвращаем post-input на его место, если он был скрыт
      if (postInput) {
        this.showElement(postInput);
      }
    }
  }

  /**
   * Показывает иконки ввода
   */
  showInputIcons() {
    this.showElementInline(this.micIcon);
    this.showElementInline(this.cameraIcon);
    this.showElement(this.submitButton);
  }

  /**
   * Показывает превью видео во время записи
   */
  showVideoPreview(videoStream) {
    // Находим контейнер с видео-превью
    const previewContainer = document.getElementById('video-preview-container');
    // Находим элемент textarea (post-input)
    const postInput = document.getElementById('post-input');

    if (previewContainer && postInput) {
      // Вставляем контейнер с превью вместо post-input
      this.insertBefore(previewContainer, postInput);
      // Скрываем post-input
      this.hideElement(postInput);
      // Показываем контейнер превью
      this.showElement(previewContainer);
    }

    // Получаем элемент video для превью
    const videoPreview = document.getElementById('video-preview');
    if (videoPreview) {
      this.setVideoSrcObject(videoPreview, videoStream);
    }
  }
}
