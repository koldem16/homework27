// 1. Дан массив чисел. Создай новый массив, где каждое число увеличено на 10.
const arrNum = [5, 10, 20, 30, 40]
const increased = arrNum.map(num => num + 10);
console.log(increased);
// 2. Дан массив строк. Оставь только строки длиннее 5 символов.
const strings = ['wasssssssUpMan', 'world of tutls', 'lorem', 'lexus', 'Range Rover'];
const longStrings = strings.filter(str => str.length > 5);
console.log(longStrings);
// 3. Дан массив чисел. Оставь только чётные.
const nums = [3, 8, 11, 14, 21, 30];
const evenNums = nums.filter(num => num % 2 === 0);
console.log(evenNums);
// 4. Дан массив объектов { name, age }. Получи массив имён.
const users = [
    { name: 'Aruzhan', age: 17 },
    { name: 'Dias', age: 18 },
    { name: 'Aibek', age: 16 }
];
const names = users.map(user => user.name);
console.log(names);
// 5. Дан массив объектов { name, age }. Отфильтруй тех, кому меньше 18.
const people = [
    { name: 'Aruzhan', age: 17 },
    { name: 'Dias', age: 18 },
    { name: 'Aibek', age: 16 }
];
const minors = people.filter(person => person.age < 18);
console.log(minors);
