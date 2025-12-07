import React from 'react';
import logo from './logo.svg';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
export function Header() {
  return (
      <header className="app-header">
        React Bulletin Board App
      </header>
  )
}
export function Main() {
  return (
      <header className="app-header">
        Mainです
      </header>
  )
}
export function Footer() {
  return (
      <footer className="App-footer">
        ©️React Bulletin Board App 2025
      </footer>
  )
}