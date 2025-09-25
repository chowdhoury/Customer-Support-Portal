# Customer Support Zone
## 1. What is JSX, and why is it used?
The full form of JSX is Javascript XML. It is used to write code in React. It allows developers to write HTML-like code inside JavaScript, which makes the UI structure more readable and easier to visualize.

### Without JSX
``` 
React.createElement("h1", null, "Hello World");
 ```
### With JSX
``` 
<h1>Hello World</h1>;
 ```

## 2. What is the difference between State and Props?
### Difference Between State and Props

| Feature     | State                                                                 | Props                                                            |
|-------------|----------------------------------------------------------------------|------------------------------------------------------------------|
| Definition  | State represents **mutable data** managed inside a component.        | Props are **read-only inputs** passed from a parent component.   |
| Ownership   | Owned and managed by the component itself.                           | Passed **from parent to child**.                                 |
| Usage       | Used for dynamic, interactive data (e.g., form inputs, toggles).     | Used for configuration and passing data (e.g., labels, styles).  |


## 3. What is the useState hook, and how does it work?

`useState` is a React hook that allows functional components to have state.

```javascript
const [state, setState] = useState(initialValue);
````

* **state** → Current value of the state.
* **setState** → Function to update the state.
* **initialValue** → Starting value of the state.

### Example

```javascript
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
```

## 4. How can you share state between components in React?


1. **Lifting State Up** – Move the state to the nearest common parent and pass it via props.  
```javascript
function Parent() {
  const [value, setValue] = useState("");
  return <>
    <ChildInput value={value} setValue={setValue} />
    <ChildDisplay value={value} />
  </>;
}
````

2. **Context API** – Use `createContext` and `useContext` for global state.

```javascript
const AppContext = createContext();
function Parent() {
  const [user, setUser] = useState("Alice");
  return <AppContext.Provider value={{user,setUser}}><Child/></AppContext.Provider>;
}
function Child() {
  const {user} = useContext(AppContext);
  return <p>User: {user}</p>;
}
```

3. **State Management Libraries** – For complex apps, use Redux, Zustand, or Recoil.




## 5. How is event handling done in React?
Here’s a **short and clean version** of your Event Handling section for a README:

Event handling in React is similar to HTML but uses **camelCase** syntax and **functions** instead of strings.

### Example
```javascript
function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
}
````

**Key Points:**

* Events use **camelCase**: `onClick`, `onChange`, etc.
* Handlers are passed as **functions**, not strings.
* React uses **Synthetic Events** for cross-browser compatibility.

