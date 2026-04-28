// create a nav div
const rootDiv = document.querySelector('#root-div');
const nav = document.createElement('div');
rootDiv.append(nav);
console.log(rootDiv);

// add class to new div
nav.classList.add('nav');
// console.log(nav);

// create nav-brand
const navBrand = document.createElement('a');
nav.append(navBrand);
// add class to nav-brand
navBrand.classList.add('nav-brand');
// set attribute
navBrand.setAttribute('href', 'index.html')
// console.log(nav);

// add text to nav-brand
navBrand.innerText = 'logo'

// create nav-menu(ul > li)
const navMenu = document.createElement('ul');
nav.append(navMenu);
navMenu.classList.add('nav-menu');
console.log(navMenu);

// create li
const navItem1 = document.createElement('li');
navMenu.append(navItem1);
navItem1.classList.add('nav-item');

navItem1.setAttribute('href', 'index.html')
navItem1.innerText = 'home'

const navItem2 = document.createElement('li');
navMenu.append(navItem2);
navItem2.classList.add('nav-item');

navItem2.setAttribute('href', 'index.html')
navItem2.innerText = 'about'

const navItem3 = document.createElement('li');
navMenu.append(navItem3);
navItem3.classList.add('nav-item')

navItem3.setAttribute('href', 'index.html')
navItem3.innerText = 'services';

const navItem4 = document.createElement('li');
navMenu.append(navItem4);
navItem4.classList.add('nav-item');

navItem4.setAttribute('href', 'index.html')
navItem4.innerText = 'contact'
console.log(navMenu)


// HERO SECTION
const hero = document.createElement('div');
rootDiv.append(hero);
hero.classList.add('container');

// grid items
const gridItem1 = document.createElement('div');
hero.append(gridItem1);
gridItem1.classList.add('grid-item');

// header 1
const header = document.createElement('h1');
gridItem1.append(header);
header.innerText = 'header';
header.style.color = 'red';
header.style.textAlign = 'center';
header.style.textTransform = 'uppercase';
header.style.padding = '10px';

// inner text1
const innerPara = document.createElement('p');
gridItem1.append(innerPara);
innerPara.innerText = 'text description';
innerPara.style.color = 'blue';
innerPara.style.textAlign = 'center';
innerPara.style.textTransform = 'uppercase';
innerPara.style.padding = '10px';
console.log(gridItem1);
// grid item 2
const gridItem2 = document.createElement('div');
hero.append(gridItem2);
gridItem2.classList.add('grid-item');

// header2
const header2 = document.createElement('h1');
gridItem2.append(header2)
header2.innerText = 'header';
header2.style.color = 'red';
header2.style.textAlign = 'center';
header2.style.textTransform = 'uppercase';
header2.style.padding = '10px';

// inner text 2
const para2 = document.createElement('p');
gridItem2.append(para2);
para2.innerText = 'text description';
para2.style.color = 'blue';
para2.style.textAlign = 'center';
para2.style.textTransform = 'uppercase';
para2.style.padding = '10px'

const gridItem3 = document.createElement('div');
hero.append(gridItem3);
gridItem3.classList.add('grid-item');
// header3
const header3 = document.createElement('h1');
gridItem3.append(header3)
header3.innerText = 'header';
header3.style.color = 'red';
header3.style.textAlign = 'center';
header3.style.textTransform = 'uppercase';
header3.style.padding = '10px';

// inner text 3
const para3 = document.createElement('p');
gridItem3.append(para3);
para3.innerText = 'text description';
para3.style.color = 'blue';
para3.style.textAlign = 'center';
para3.style.textTransform = 'uppercase';
para3.style.padding = '10px'

console.log(hero)
























// const arr = [];
// arr.push('bags');
// arr[1] = 'glasses';
// arr[2] = 'phones';
// arr[3] = 'shoes';
// arr[4] = 'books'

// function name () {
//     for (let i = 0; i < arr.length; i++) {
//         console.log(arr[i])
//     }
// }

// name()