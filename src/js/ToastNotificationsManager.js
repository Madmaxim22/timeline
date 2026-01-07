/**
 * Класс для управления всплывающими уведомлениями (toast notifications)
 */
export class ToastNotificationsManager {
  /**
   * Показывает всплывающее уведомление
   * @param {string} message - текст уведомления
   * @param {string} type - тип уведомления ('info', 'error', 'success')
   * @param {number} duration - длительность отображения в миллисекундах (по умолчанию 5000)
   */
  static showToastNotifications(message, type = 'info', duration = 5000) {
    // Удаляем существующее уведомление, если оно есть
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
      existingToast.remove();
    }

    // Создаем элемент уведомления
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.textContent = message;

    // Добавляем уведомление в документ
    document.body.append(toast);

    // Функция для удаления уведомления с анимацией
    const removeToast = () => {
      if (!toast.isConnected) return; // Проверяем, все ли еще элемент подключен к DOM

      toast.style.animation = 'slideOutRight 0.4s ease-out';

      // Ждем окончания анимации перед удалением
      toast.addEventListener(
        'animationend',
        () => {
          if (toast.parentNode) {
            toast.remove();
          }
        },
        { once: true }
      );
    };

    // Запускаем таймер для автоматического удаления
    const autoRemoveTimer = setTimeout(removeToast, duration);

    // Добавляем обработчик клика для немедленного закрытия уведомления
    toast.addEventListener('click', () => {
      clearTimeout(autoRemoveTimer); // Отменяем автоматическое удаление
      removeToast();
    });
  }
}
