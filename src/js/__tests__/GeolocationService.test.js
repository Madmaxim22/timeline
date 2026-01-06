import { GeolocationService } from '../GeolocationService.js';

describe('GeolocationService', () => {
  describe('parseCoordinates', () => {
    test('должен корректно обрабатывать координаты с пробелом (51.50851, −0.12572)', () => {
      const result = GeolocationService.parseCoordinates('51.50851, -0.12572');
      expect(result).toEqual({
        latitude: 51.50851,
        longitude: -0.12572,
      });
    });

    test('должен корректно обрабатывать координаты без пробела (51.50851,−0.12572)', () => {
      const result = GeolocationService.parseCoordinates('51.50851,-0.12572');
      expect(result).toEqual({
        latitude: 51.50851,
        longitude: -0.12572,
      });
    });

    test('должен корректно обрабатывать координаты в квадратных скобках ([51.50851, −0.12572])', () => {
      const result = GeolocationService.parseCoordinates(
        '[51.50851, -0.12572]'
      );
      expect(result).toEqual({
        latitude: 51.50851,
        longitude: -0.12572,
      });
    });

    test('должен выбрасывать исключение при неверном формате', () => {
      expect(() => {
        GeolocationService.parseCoordinates('invalid format');
      }).toThrow('Invalid coordinate format');
    });

    test('должен выбрасывать исключение при неверных числовых значениях', () => {
      expect(() => {
        GeolocationService.parseCoordinates('not_a_number, -0.12572');
      }).toThrow('Invalid coordinate values');
    });

    test('должен выбрасывать исключение при широте вне диапазона', () => {
      expect(() => {
        GeolocationService.parseCoordinates('95.50851, -0.12572');
      }).toThrow('Latitude must be between -90 and 90');
    });

    test('должен выбрасывать исключение при долготе вне диапазона', () => {
      expect(() => {
        GeolocationService.parseCoordinates('51.50851, 200.12572');
      }).toThrow('Longitude must be between -180 and 180');
    });
  });
});
