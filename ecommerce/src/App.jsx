
import ResponsiveAppBar from './CommonComponent/Navigation'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './HomeComponent/Dashboard';
import ProductList from './ProductsComponents/Products';
import AddProduct from './ProductsComponents/AddProduct';
import LoginPage from './AuthComponent/Login';
import SignupPage from './AuthComponent/SignUp';

function App() {
    return (
        <BrowserRouter>
            <ResponsiveAppBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/ProductList" element={<ProductList />} />                
                <Route path="/AddProduct" element={<AddProduct />} />                
                <Route path="/Login" element={<LoginPage />} />                
                <Route path="/Signup" element={<SignupPage />} />                
            </Routes>
        </BrowserRouter>
    )
}
export default App
