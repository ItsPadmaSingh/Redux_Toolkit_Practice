# 🚀 Redux Toolkit Learning Guide

This repository contains my learning journey of **Redux Toolkit (RTK)** — a modern and efficient way to manage state in React applications.

---

## 📌 What is Redux Toolkit?

Redux Toolkit is the official, recommended way to write Redux logic. It simplifies:
- Store setup
- Reducers
- State management
- Async logic

---

## ⚡ Why Redux Toolkit?

- ✅ Less boilerplate code
- ✅ Built-in best practices
- ✅ Easy to understand
- ✅ Powerful DevTools support
- ✅ Built-in middleware (Thunk)

---

## 🧠 Core Concepts

### 1. Store
The central place where your app's state is stored.

### 2. Slice

A slice is a collection of Redux logic for a specific feature.

It contains:
- Initial state  
- Reducers  
- Actions (auto-generated)

### 3. Reducers

Reducers are functions that update the state.

- They take the current state and action as input  
- Return the updated state  
- In Redux Toolkit, you can write "mutating" logic (handled internally using Immer)  

---

### 4. Actions

Actions are used to trigger state changes.

---

### 5. Provider

The Provider makes the Redux store available to the entire React app.

---

### 6. useSelector & useDispatch

- `useSelector` → Access state  
- `useDispatch` → Dispatch actions  
