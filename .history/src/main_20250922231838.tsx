// Test if basic JavaScript works
console.log("JavaScript is running!");
document.getElementById('root')!.innerHTML = '<h1 style="color: red; font-size: 48px;">DIRECT DOM MANIPULATION WORKS</h1>';

// Now try React
import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log("About to create React root...");
try {
  const root = createRoot(document.getElementById('root')!);
  console.log("React root created successfully");
  
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
  console.log("React render called");
} catch (error) {
  console.error("Error creating or rendering React app:", error);
  document.getElementById('root')!.innerHTML = '<h1 style="color: red;">React Error: ' + error + '</h1>';
}
