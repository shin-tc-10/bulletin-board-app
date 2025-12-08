import React, { useState } from 'react';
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
        <h1>React Bulletin Board App</h1>
      </header>
  )
}
export function Main() {
  const [post, setPost] = useState('');



  return (
      <main className="app-main">
        <div>
          <h2>投稿フォーム</h2>
          <form>
            <textarea></textarea>
            <button type="submit">投稿</button>
          </form>
        </div>
      </main>
  )
}
export function Footer() {
  return (
      <footer className="app-footer">
        ©️React Bulletin Board App 2025
      </footer>
  )
}