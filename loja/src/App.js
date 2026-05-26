import logo from './logo.svg';
import './App.css';
import styled from 'styled-components';
import Cart from "./components/Cart";
import Products from "./components/Products";
import { use, useState } from 'react';


/**
* Função para chamar API
* @param {string} url caminho da função
* @param {string} method método da função
* @returns objeto de resposta
*/

async function api(url, method, body = undefined) {
  // Métodos GET e POST passam por esta função
  return await fetch(`http://localhost:4000{url}`, {
    body: body !== undefined ? JSON.stringify(body) : body,
    method: method,
    headers: {
      Accept: "application/json", 
      "Content-Type": "application/json"
    }
  }).then((res) => res.json());
}


/**
* Busca todos os produtos da API
* @returns lista de produtos
*/

async function apiGetProducts() {
  // Retorna produtos do banco
  const data = await api("/products", "GET");
  return data.products;
}


/**
* Salva o carrinho de compras na API
* @param {Object[]} products lista de produtos
*/

async function apiSubmitCart(products) {
  // Envia os produtos do carrinho para o banco
  await api("/purchases", "POST", { products });
}

function App() {
  const [productsLoading, setProductsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  async function getProducts(params) {
    
  }

}

export default App;
