// Solo código de frontend, NO Express, NO require, NO rutas, NO controladores

// Si quieres usar axios, puedes hacerlo así:
import axios from 'axios';

// Usando fetch para el chatbot
export async function sendChatMessage(message) {
  const response = await fetch('http://localhost:5000/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!response.ok) throw new Error('Error en la respuesta del servidor');
  return await response.json();
}

// Usando fetch para productos
export const fetchProducts = async () => {
  const res = await fetch('/api/products');
  return await res.json();
};

// Si prefieres axios para productos:
// export const fetchProducts = async () => {
//   const res = await axios.get('/api/products');
//   return res.data;
// };
