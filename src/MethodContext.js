import { EventEmitter } from './EventEmitter';

/**
 * 1. Работа с EventEmitter
 */
export const obj = {
    count: 0,

    // Сохраняем ссылку на обработчик, чтобы использовать её в unsubscribe
    _handler: null,

    subscribe() {
        // Создаем функцию-обработчик, которая увеличивает count
        this._handler = () => {
            this.count += 1;
        };
        // Подписываемся на событие 'click'
        EventEmitter.on('click', this._handler);
    },

    unsubscribe() {
        // Отписываемся от события, передавая ту же самую функцию
        EventEmitter.off('click', this._handler);
    },
};

/**
 * 2. Вызов метода second из first с обратными аргументами
 */
export const obj1 = {
    first(...args) {
        // Вызываем second с перевернутым массивом аргументов
        // Метод reverse() меняет массив на месте, поэтому используем [...args], чтобы не испортить исходный
        this.second(...args.reverse());
    },

    second() {
        // здесь ничего писать не нужно
    },
};
