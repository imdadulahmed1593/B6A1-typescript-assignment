## ১) Interface এবং Type এর মধ্যে প্রধান পার্থক্য

TypeScript-এ দুইটি সাধারণ উপায় আছে টাইপ-ডিফাইন করার: `interface` এবং `type`। দুটো দিয়েই আমরা অবজেক্টের আকার (shape) বর্ণনা করতে পারি, কিন্তু তাদের কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

- উদ্দেশ্য ও ক্ষমতা

  - `interface` মূলত object (object shape), callable types বা index signatures বর্ণনা করার জন্য ডিজাইন করা হয়েছে। এটি ক্লাসের সাথে ভালো কাজ করে (implements/extends)।
  - `type` (type alias) অনেক বেশি সার্বজনীন — এটি primitive aliases, union types, tuple types, mapped types, ইত্যাদি সবই রাখে। অর্থাৎ `type` কেবল অবজেক্টেই সীমাবদ্ধ নয়।

- Declaration merging (পুনরায় ঘোষণা করা)

  - একই `interface` একাধিকবার ঘোষণা করলে TypeScript তাদের merge করে (declaration merging)। এটি কখনো কখনো লাইব্রেরি ডিক্লারেশনে ব্যবহারকারীকে সুবিধা দেয়।
    উদাহরণ:

    ```ts
    interface Point {
      x: number;
    }
    interface Point {
      y: number;
    }

    // এখন Point === { x: number; y: number; }
    const p: Point = { x: 1, y: 2 };
    ```

  - `type` এর ক্ষেত্রে একই নামের alias পুনরায় ডিক্লেয়ার করা যায় না — redeclaration এরর হবে।

- Union ও Tuple ইত্যাদি

  - `type` ব্যবহার করে union বা tuple বানানো যায়:
    ```ts
    type ID = string | number;
    type Pair = [number, number];
    ```
  - `interface` দিয়ে সরাসরি union তৈরি করা যায় না।

- Extending / Combining

  - `interface` একাধিক interface `extends` করতে পারে:
    ```ts
    interface A {
      a: string;
    }
    interface B extends A {
      b: number;
    }
    ```
  - `type`-এ টাইপ এক্সটেন্ড করতে হলে intersection ব্যবহার করতে হয়:
    ```ts
    type A = { a: string };
    type B = A & { b: number };
    ```

- Classes এবং Implements

  - ক্লাস সাধারণত `implements InterfaceName` করে interface অনুযায়ী কনট্রাক্ট ফুলফিল করে।
  - ক্লাস `implements` দিয়ে এমন একটি `type`-ও ব্যবহার করতে পারে যদি সেই type একটি অবজেক্ট টাইপকে রেজল্ভ করে — কিন্তু interface কনভেনশনালি ক্লাস কনট্রাক্টে বেশি ব্যবহৃত হয়।

- কখন কোনটা ইউজ করা উচিত?

  - যদি library/public API বা ক্লাস কনট্রাক্ট ডিজাইন করা লাগে -> `interface` (আর declaration merging দরকার হলে মাস্ট)।
  - যদি union/tuple/mapped type বা alias করতে হয়, বা জেনেরিক utility টাইপ ব্যবহার করতে হয় -> `type` বেশি উপযোগী।
  - অনেক টিমেই একটি স্টাইল গাইড থাকে — কোডিং প্রেফারেন্স অনুযায়ী টাইপ অথবা ইন্টারফেস ইউজ করা উচিত বেসড অন টিম স্টাইল।

- চিটশিট
  - interface: declaration merging, extends, readable class contracts
  - type: union/tuple/primitive aliases, intersections, mapped types, বেশি expressive

উদাহরণ:

```ts
// interface merging
interface User {
  name: string;
}
interface User {
  age: number;
} // merged

// type union
type ID = number | string;

// interface extends
interface A {
  a: string;
}
interface B extends A {
  b: number;
}

// type intersection
type C = { a: string };
type D = C & { b: number };
```

---

## ২) `keyof` কী এবং এটা কিভাবে ব্যবহার করা হয়? (উদাহরণসহ)

`keyof` হল TypeScript-এর একটি operator যা কোনো টাইপ T-এর প্রপার্টি নামগুলোর একটি union টাইপ রিটার্ন করে — অর্থাৎ `T`-এর কী কী প্রপার্টি আছে সেগুলোর একটি string-literal union বানায়।

উদাহরণ:

```ts
type Person = { name: string; age: number };
type PersonKeys = keyof Person; // "name" | "age"
```

- Indexed access type (T[K])
  - `T[K]` হচ্ছে indexed access type — টাইপ `T`-এর প্রপার্টি `K`-এর টাইপ কি। যদি `K` একটি `keyof T` হয়, তাহলে `T[K]` সেই প্রপার্টির টাইপ হবে।
  - সাধারণভাবে `K extends keyof T` ব্যবহার করে জেনেরিক ফাংশন বানানো যায়, যা টাইপ-সেফভাবে প্রপার্টি অ্যাক্সেস করে।

উদাহরণ — একটি `pluck` ফাংশন:

```ts
type Person = { name: string; age: number; city?: string };

function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const p: Person = { name: "Rafi", age: 30 };
const name = pluck(p, "name"); // inferred type: string
const age = pluck(p, "age"); // inferred type: number
// const invalid = pluck(p, 'salary'); // Error: 'salary' is not assignable to parameter of type 'keyof Person'
```

এই উদাহরণে `K extends keyof T` মানে হলো, `key` অবশ্যই `obj`-এর কোনো বৈধ প্রপার্টি। আর `T[K]` রিটার্ন টাইপ অটোমেটিকালি সেই প্রপার্টির টাইপ দেয় — ফলে compile-time-এ টাইপ সেফটি পাওয়া যায়।

আরেকটি প্রাসঙ্গিক ব্যবহার — generically select করা (partial picks):

```ts
function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const res: Partial<T> = {};
  for (const k of keys) {
    res[k] = obj[k];
  }
  return res as Pick<T, K>;
}

const person = { name: "Rafi", age: 30, city: "Dhaka" };
const justName = pick(person, ["name"]); // { name: 'Rafi' }
```

`keyof` ও indexed access (`T[K]`) একসাথে জেনেরিক, টাইপ-সেফ utility তৈরি করতে খুব শক্তিশালী। এটি dynamic যতই মনে হোক না কেন, compile-time এ টাইপ সেফটি ধরে রাখে।
