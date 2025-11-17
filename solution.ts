function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value * 10;
  }

  if (typeof value === "boolean") {
    return !value;
  }

  throw new Error("Unsupported type");
}

function getLength(value: string | unknown[]): number {
  if (typeof value === "string") {
    return value.length;
  }

  if (Array.isArray(value)) {
    return value.length;
  }

  throw new Error("Unsupported type");
}

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

interface Item {
  title: string;
  rating: number;
}

function filterByRating(items: Item[]): Item[] {
  return items.filter((item) => item.rating >= 4);
}

interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}

function getUniqueValues(
  array1: (string | number)[],
  array2: (string | number)[]
): (string | number)[] {
  const result: (string | number)[] = [];
  const seen: { [key: string]: boolean } = {};

  function addElement(element: string | number): void {
    result[result.length] = element;
  }

  for (let i = 0; i < array1.length; i++) {
    const element = array1[i];
    if (element !== undefined) {
      const key = String(element);
      if (!seen[key]) {
        seen[key] = true;
        addElement(element);
      }
    }
  }

  for (let i = 0; i < array2.length; i++) {
    const element = array2[i];
    if (element !== undefined) {
      const key = String(element);
      if (!seen[key]) {
        seen[key] = true;
        addElement(element);
      }
    }
  }

  return result;
}

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
  return products.reduce((total, product) => {
    const basePrice = product.price * product.quantity;

    if (product.discount !== undefined && product.discount > 0) {
      const discountAmount = (basePrice * product.discount) / 100;
      return total + (basePrice - discountAmount);
    }

    return total + basePrice;
  }, 0);
}
