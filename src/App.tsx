import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

import {
  AboutPage,
  ShopPage,
  ContactPage,
  GalleryPage,
  PrivacyPolicyPage,
  TermsPage,
  LoginPage,
  HomePage,
  ProductPage,
} from './pages'
import { itemData } from './data/itemData'
import './App.css'

function App() {
  return (
    <BrowserRouter>
          <Header />
          <div className='main-content content-wrapper'>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path='/product_page.test' element={<ProductPage data={itemData} />} />
            </Routes>
          </div>
          <Footer />
    </BrowserRouter>
  )
}

export default App
