<!-- DOM NAVIGATION: how to refer to the DOM (Document Object Module) -->
In other to target elements in the DOM, we use the selectors.

<!-- SELECTORS -->
Javascript selectors are used to target elements in the DOM. The following selectors are used to manipulate the dom
getElementById('id');
getElementByClassName('className');
getElementByTagName()
querySelector('div');
querySelectorAll('class List');

// getElementById();
const para = document.getElementById('para1');
console.log(para)

// getElementByClassName();
const container = document.getElementsByClassName('container');
console.log(container);

 // getElementByTagName()
const tagName = document.getElementsByTagName('div');
console.log(tagName)

// querySelector: selects a single element or the first item of multiple elements either by tagName, className or id
const cn = document.querySelector('.container');
console.log(cn)

// querySelectorAll(): selects multiple elements and returns a nodeList of elements that matches the selector
const div = document.querySelectorAll('div')
console.log(div)

// STYLING DOM ELEMENTS IN JAVASCRIPT
const styling = document.querySelector('.para');

styling.style.color = 'red';
console.log(styling);

// To style multiple elements you use the querySelectorAll and loop through them
const listItems = document.querySelectorAll('li');
for (let i = 0; i < listItems.length; i++) {
    listItems[i].style.color = 'blue';
}


// CREATE ELEMENT
To insert a new element to the html DOM, you must first create the element, and then append it to an existing element.

// 1. target the parent element
const ul = document.querySelector('ul');
// 2. create new element
const li = document.createElement('li');
// 3. append new element to node
ul.append(li);
console.log(ul);

<!-- HOW TO MODIFY TEXTS -->
// innerText
li.innerText = 'innerText added'
console.log(ul);

// innterHTML
li.innerHTML = 'innerHTML added';
console.log(ul);

// innerTextContent
li.textContent = 'text content added'
console.log(ul);

NOTE: you don't want to use innerHTML because of the security issues, its recommended to use innerText.

// MODIFY AND MANIPULATE ELEMENTS USING ATTRIBUTES AND CLASSES
    <!-- ATTRIBUTES -->
// 1. Set attribute: sets an attribute to your specified element and takes in 2 values, attribute name, and value.
li.setAttribute('id', 'newId');
console.log(li);

// 2. Remove attribute: removes an attribute from an element
li.remove('li');
console.log(typeof 'li');

 // 3. Get attribute
const title = document.querySelector('#newId');
console.log(title)

<!-- CLASSES -->
// add class to element
li.classList.add('list-item');
console.log(li)

// remove class
li.classList.remove('list-item')
console.log(li)





<!-- INTRODUCTION TO JAVASCRIPT OOP -->

<!-- Variable Names are used as containers to hold objects and values -->
While declaring variable names, note that javascript is case sensitive. lastname is not the same as lastName.
<!-- RULES -->
1. hyphen is not allowed in javascript, it is reserved for mathematical operations such as minus(-)
    last-name // invalid
    last_name // valid
2. you can not start with a number to name a variable
    1name // invalid
    name1 // valid

Rules for identifiers:

Must start with a letter, _, or $
Can contain digits after the first character
Cannot be a reserved keyword (let, const, if, etc.)
Are case-sensitive
camelCase is used 
UpperCamelCase is allowed

<!-- CONCATENATION -->
This is the ability to join two or more variables
    let firstName = 'John';
    let lastName = 'Doe';
    firstName + ' ' + lastName // output is John Doe

<!-- TEMPLATE LITERALS -->
They are used to embed javascript variables in strings rather than concatenating variables.
    `${variableName}
    it also allows you write multiple lines of code
    within a string`

<!-- LENGTH OF STRING -->
The length of a string returns the total number of characters in a string variable and denoted with the .length property.
    lastName.length // outputs 3
It includes letters, numbers, whitespaces, and punctuations
An empty string has a length of 0.

<!-- STRING METHODS allows you to manipulate texts in javascript -->
at() - this returns a new string (single character) located at the specified index
For example:
<!-- global variables are declared here for all string methods -->
    let name = 'John Doe';
    let country = 'Nigeria';

    name.at(0); // outputs J;

charAt() - returns the character of a specified index
    name.charAt(1); //outputs o;

concat() - returns a string that contains the concatenation of two of more strings.
    name.concat(person)

includes('character')  - returns true if a character/search string is included in a string, and false if it's not included
    name.includes('Daniel') // returns false

indexOf('character') - returns the index of a specific character
    name.indexOf('J') // 0

lastIndexOf('e') - returns the last index of a string, and is best used in arrays
    name.lastIndexOf('e')

length - is a property that returns the total length of a string
    name.length

replace() is used to replace a character in a string. It takes a character or word and replaces it with another.
    name.replace('John', 'Daniel');

replaceAll() - returns all instances of a substring in a string
    replaceAll('Doe', 'Smith');

repeat() - repeats a string
    name.repeat(3);

slice() - returns a section of a string by entering the start and end index
    name.slice(2, 6);

trim() - this method is used to remove any white spaces
    name.trim();

startsWith() - is used to determine if a string starts with a given character and returns true or false
    name.startsWith('k');

endsWith() - is used to determine if a string ends with a given character and returns true or false
    name.endsWith(' ');

split() - converts the strings and returns an array of object
    name.split(); // outputs ['John Doe']
    name.split(' ') // ['John', 'Doe']

substring() - returns a substring of a specified location as a string. It takes in two arguments, start and end index
    name.substring(7, 9);

toLowerCase() - converts all alphabets to lower case
    name.toLowerCase();

toUpperCase() - conveerts all alphabets to upper case
    name.toUpperCase();

    <!-- CONVERTING A STRING TO AN INTEGER -->
let age = parseInt('24');
console.log(typeof age)

parseFloat();
Number();



