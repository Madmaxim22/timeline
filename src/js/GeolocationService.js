/**
 * Сервис для работы с геолокацией
 */
export class GeolocationService {
  /**
   * Получает текущую геопозицию пользователя
   * @returns {Promise<{latitude: number, longitude: number}>} Объект с координатами
   */
  static getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Геолокация не поддерживается в вашем браузере'));
        return ;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(new Error(`Ошибка при работе с геолокацией: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }

  /**
   * Преобразует строку координат в объект
   * @param {string} coordString - Строка с координатами в формате "51.50851, -0.12572" или "[51.50851, -0.12572]"
   * @returns {{latitude: number, longitude: number}} Объект с координатами
   */
  static parseCoordinates(coordString) {
    // Убираем квадратные скобки, если они есть
    const cleanedString = coordString.replace(/^\[|\]$/g, '').trim();

    // Разбиваем строку на части по запятой
    const parts = cleanedString.split(',');

    if (parts.length !== 2) {
      throw new Error('Invalid coordinate format');
    }

    // Преобразуем строки в числа, убирая лишние пробелы
    const latitude = parseFloat(parts[0].trim());
    const longitude = parseFloat(parts[1].trim());

    // Проверяем, являются ли значения корректными числами
    if (isNaN(latitude) || isNaN(longitude)) {
      throw new Error('Invalid coordinate values');
    }

    // Проверяем диапазоны координат
    if (latitude < -90 || latitude > 90) {
      throw new Error('Latitude must be between -90 and 90');
    }

    if (longitude < -180 || longitude > 180) {
      throw new Error('Longitude must be between -180 and 180');
    }

    return {
      latitude: latitude,
      longitude: longitude,
    };
  }
}
