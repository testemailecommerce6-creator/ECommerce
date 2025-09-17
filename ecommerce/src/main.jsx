import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './AuthComponent/Login'
import App from './App'

import Products from './ProductsComponents/Products'
import SignupPage from './AuthComponent/SignUp'
import VerifyEmail from './AuthComponent/VerifyEmail'
import HomePage from './HomeComponent/Dashboard'
import ResponsiveAppBar from './CommonComponent/Navigation'
createRoot(document.getElementById('root')).render(
  <StrictMode>
        <App />
  </StrictMode>
)
