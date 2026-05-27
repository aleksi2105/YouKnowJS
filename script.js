'use strict';

const booksList = document.querySelector('.books')
const books = document.querySelectorAll('.book');
const book3Title = document.querySelectorAll('.books a')[4];
const promo = document.querySelector('.adv');
const book2 = books[0];
const book5 = books[5];
const book6 = books[2];
const book2Chapters = book2.querySelectorAll('li');
const book5Chapters = book5.querySelectorAll('li');
const book6Chapters = book6.querySelectorAll('li');
const newChapter = document.createElement('li');

books[0].before(books[1]);
books[3].before(books[4]);
books[5].after(books[2]);

document.body.style.backgroundImage = "url('image/you-dont-know-js.jpg')";

book3Title.textContent = "Книга 3. this и Прототипы Объектов";

promo.remove();

book2Chapters[10].before(book2Chapters[2]);
book2Chapters[3].after(book2Chapters[6]);
book2Chapters[6].after(book2Chapters[8]);

book5Chapters[1].after(book5Chapters[9]);
book5Chapters[4].after(book5Chapters[2]);
book5Chapters[7].after(book5Chapters[5]);

newChapter.textContent = "Глава 8: За пределами ES6";
book6Chapters[8].append(newChapter);

console.log(books);
console.log(book6Chapters);



