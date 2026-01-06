import './css/style.css';
import { TimelineApp } from './js/TimelineApp.js';

// Инициализируем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  new TimelineApp();
});