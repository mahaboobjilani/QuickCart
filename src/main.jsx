import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './stores/context/CartContext.jsx'
import { UserProvider } from './stores/context/UserContext.jsx'  // <-- import UserProvider
import Layout from './Layout/Layout.jsx'
import { OrdersProvider } from './stores/context/OrderContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider> {/* 👈 Add this wrapper */}
        <CartProvider>
          <OrdersProvider>
            <Layout>
              <App />
            </Layout>
          </OrdersProvider>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
)
