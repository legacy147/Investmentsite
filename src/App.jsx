
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { InvestmentProvider } from './context/InvestmentContext.jsx';


import Layout from './components/layout/Layout.jsx';


import Home from './pages/Home.jsx';
import Investments from './pages/Investments.jsx';
import InvestmentDetails from './pages/InvestmentDetails.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/SignUp.jsx';
import Profile from './pages/Profile.jsx';
import PaymentSuccess from './pages/PaymentSuccess.jsx';
import NotFound from './pages/NotFound.jsx';
import './index.css';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <InvestmentProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/investments" element={<Investments />} />
                  <Route path="/investment/:id" element={<InvestmentDetails />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/payment-success" element={<PaymentSuccess />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            </Router>
          </InvestmentProvider>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App