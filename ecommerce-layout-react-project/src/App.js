import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import { Container } from "react-bootstrap";
import Home from "./components/Home";
import Footer from "./components/Footer";
import LoginScreen from "./components/screens/LoginScreen";
import SignupScreen from "./components/screens/SignupScreen";
import CartScreen from "./components/screens/CartScreen";
import CheckoutScreen from "./components/screens/CheckoutScreen";

function App() {

  const [cart, setCart] = useState([]);

  return (
    <>
      <BrowserRouter>

        <Header cart={cart} />

        <main>
          <Container>

            <Routes>

              <Route
                path="/"
                element={
                  <Home
                    cart={cart}
                    setCart={setCart}
                  />
                }
              />

              <Route
                path="/signup"
                element={<SignupScreen />}
              />

              <Route
                path="/login"
                element={<LoginScreen />}
              />

              <Route
                path="/cart"
                element={
                  <CartScreen
                    cart={cart}
                    setCart={setCart}
                  />
                }
              />

              <Route
                path="/checkout"
                 element={
    <CheckoutScreen
      cart={cart}
      setCart={setCart}
    />
  }
              />

              

            </Routes>

          </Container>
        </main>

        <Footer />

      </BrowserRouter>
    </>
  );
}

export default App;