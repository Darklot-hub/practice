function isValid(s) {
    // Пустая строка считается правильной
    if (s.length === 0) return true;
    
    // Если длина нечетная, сразу возвращаем false (не может быть правильной)
    if (s.length % 2 !== 0) return false;
    
    // Стек для хранения открывающих скобок
    const stack = [];
    
    // Объект с соответствием закрывающих скобок открывающим
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    // Проходим по каждому символу строки
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        // Если это открывающая скобка
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char); // Кладем в стек
        } 
        // Если это закрывающая скобка
        else if (char === ')' || char === ']' || char === '}') {
            // Если стек пуст — нет открывающей скобки для закрытия
            if (stack.length === 0) {
                return false;
            }
            
            // Достаем последнюю открывающую скобку
            const lastOpen = stack.pop();
            
            // Проверяем, соответствует ли она закрывающей
            if (brackets[char] !== lastOpen) {
                return false; // Типы скобок не совпадают
            }
        }
    }
    
    // Если стек пуст — все скобки закрыты правильно
    return stack.length === 0;
}


// Примеры из задания
console.log('=== Примеры из задания ===');
console.log(isValid('()'));        // true
console.log(isValid('()[]{}'));    // true
console.log(isValid('(]'));        // false
console.log(isValid('([)]'));      // false
console.log(isValid('{[]}'));      // true

// Дополнительные тесты
console.log('\n=== Дополнительные тесты ===');

// Пустая строка
console.log(isValid(''));          // true

// Одна скобка
console.log(isValid('('));         // false
console.log(isValid(')'));         // false

// Простые последовательности
console.log(isValid('()'));        // true
console.log(isValid('[]'));        // true
console.log(isValid('{}'));        // true

// Вложенные скобки
console.log(isValid('(())'));      // true
console.log(isValid('[[[]]]'));    // true
console.log(isValid('{{}}'));      // true

// Смешанные вложенные
console.log(isValid('({[]})'));    // true
console.log(isValid('[{()}]'));    // true

// Неправильные последовательности
console.log(isValid('(['));        // false
console.log(isValid('])'));        // false
console.log(isValid('([)]'));      // false (перекрестные скобки)
console.log(isValid('({)}'));      // false
console.log(isValid('(()'));       // false
console.log(isValid('())'));       // false

// Сложные примеры
console.log(isValid('{[()()][]}'));    // true
console.log(isValid('{[()](})'));      // false
console.log(isValid('()[]{}(())'));    // true