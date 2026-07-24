# To-Do List Web App

**Task 2 — Web Development Internship (Elevate Labs)**

A dynamic front-end To-Do List built with **Vanilla JavaScript** (no frameworks/libraries). Users can add tasks, mark them complete, delete them, filter by status, and their list persists across page reloads via `localStorage`.

## 🔧 Tools Used
- VS Code
- Chrome Browser
- Live Server (VS Code extension)

## 📁 Files
- `index.html` — page structure (input, add button, list container, filters)
- `style.css` — layout and styling
- `script.js` — DOM manipulation, event handling, and state logic

## ✨ Features
- Add new tasks (via button click or pressing Enter)
- Mark tasks as complete/incomplete (checkbox toggle)
- Delete individual tasks
- Filter tasks: All / Active / Completed
- Live count of remaining tasks
- "Clear Completed" button to bulk-remove finished tasks
- Tasks persist after refresh using `localStorage`
- Basic HTML-escaping on task text to avoid injection issues

## ▶️ How to Run
1. Clone/download this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server** (or just open the file directly in Chrome).
4. Start adding tasks!

## 🧠 What I Learned
- Selecting and creating DOM elements dynamically
- Attaching event listeners and using **event delegation** on the list container (instead of adding a listener to every single item)
- Managing application state with a JavaScript array of task objects
- Toggling CSS classes to reflect state (`completed`)
- Persisting data in the browser using `localStorage`
- Difference between `var`, `let`, and `const`, and how arrow functions/closures come into play when writing handlers

## 📝 Interview Questions (Task Answers)

1. **How do you select elements in the DOM?**
   Using methods like `document.getElementById()`, `document.querySelector()`, `document.querySelectorAll()`, or `document.getElementsByClassName()`.

2. **What are event listeners?**
   Functions attached to an element that run in response to a specific event (like `click`, `keydown`), added via `addEventListener(event, handler)`.

3. **Explain event delegation.**
   Instead of attaching a listener to every child element, you attach one listener to a common parent and use `event.target` to detect which child triggered it. This is efficient for dynamically added elements (like new to-do items).

4. **How do you prevent default behavior in JS?**
   Call `event.preventDefault()` inside the event handler — e.g., to stop a form from submitting or Enter key from adding a newline.

5. **What is the difference between `var`, `let`, and `const`?**
   `var` is function-scoped and can be redeclared/updated; `let` is block-scoped and can be updated but not redeclared in the same scope; `const` is block-scoped and cannot be reassigned after declaration (though object/array contents can still be mutated).

6. **How does bubbling and capturing work in events?**
   Capturing phase: the event travels from the root down to the target. Bubbling phase: after hitting the target, it travels back up through its ancestors. By default, `addEventListener` listens during the bubbling phase unless you pass `{ capture: true }`.

7. **How do you add and remove classes in JS?**
   Using the `classList` API: `element.classList.add('className')`, `element.classList.remove('className')`, and `element.classList.toggle('className')`.

8. **What is closure in JavaScript?**
   A closure is when a function retains access to variables from its outer (enclosing) scope even after that outer function has finished executing.

9. **Explain arrow functions.**
   A shorter syntax for writing functions (`const fn = () => {}`) that does not have its own `this` binding — it inherits `this` from the surrounding lexical scope, unlike regular functions.

10. **What is the difference between `==` and `===`?**
    `==` compares values after type coercion (loose equality), while `===` compares both value and type without coercion (strict equality). `===` is generally preferred to avoid unexpected bugs.

## 🔑 Key Concepts Covered
DOM, Event Listeners, JavaScript ES6, Dynamic UI, Arrays
