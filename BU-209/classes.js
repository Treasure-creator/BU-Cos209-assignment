// CLASSES
/* A class is a type of function, but instead of using the function key word, we use the keyword
class to initiate it and the properties are alligned inside a constructor() method.*/
// It makes JavaScript more object-oriented and structured.

class Person {
    constructor(name, age) {  // constructor initializes the object
      this.name = name;
      this.age = age;
    }
  
    greet() {  // method inside the class
      return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
  }
  
  const john = new Person("John", 25);
  console.log(john.greet()); 
  // Output: Hi, I'm John and I'm 25 years old
  