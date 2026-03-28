function deepClone(obj, hash = new WeakMap()) {
  // Обработка примитивных типов и null/undefined
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // Проверка на циклические ссылки
  if (hash.has(obj)) {
    return hash.get(obj);
  }

  // Обработка Date
  if (obj instanceof Date) {
    const copy = new Date(obj);
    hash.set(obj, copy);
    return copy;
  }

  // Обработка Map
  if (obj instanceof Map) {
    const copy = new Map();
    hash.set(obj, copy);

    for (let [key, value] of obj) {
      copy.set(deepClone(key, hash), deepClone(value, hash));
    }

    return copy;
  }

  // Обработка Set
  if (obj instanceof Set) {
    const copy = new Set();
    hash.set(obj, copy);

    for (let value of obj) {
      copy.add(deepClone(value, hash));
    }

    return copy;
  }

  // Обработка массива
  if (Array.isArray(obj)) {
    const copy = [];
    hash.set(obj, copy);

    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepClone(obj[i], hash);
    }

    return copy;
  }

  // Обработка обычного объекта
  // Сохраняем прототип
  const prototype = Object.getPrototypeOf(obj);
  const copy = Object.create(prototype);
  hash.set(obj, copy);

  // Получаем все ключи (включая символы)
  const keys = [
    ...Object.getOwnPropertyNames(obj),
    ...Object.getOwnPropertySymbols(obj),
  ];

  // Копируем каждое свойство
  for (let key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor) {
      // Если свойство содержит значение, копируем его рекурсивно
      if (descriptor.value !== undefined) {
        descriptor.value = deepClone(descriptor.value, hash);
      }

      // Копируем свойство с сохранением всех характеристик
      Object.defineProperty(copy, key, descriptor);
    }
  }

  return copy;
}
