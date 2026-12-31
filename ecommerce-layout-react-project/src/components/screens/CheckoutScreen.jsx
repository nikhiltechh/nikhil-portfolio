import React from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";

function CheckoutScreen({ cart, setCart }) {

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  const checkoutHandler = (e) => {
    e.preventDefault();

    alert("Order Placed Successfully");

    setCart([]);
  };

  return (
    <div className="mt-4">

      <h1>Checkout</h1>

      <Row>

        <Col md={7}>

          <Form onSubmit={checkoutHandler}>

            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter full name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>

              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter address"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter city"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>PIN Code</Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter PIN code"
                required
              />
            </Form.Group>

            <Button
              variant="success"
              type="submit"
            >
              Place Order
            </Button>

          </Form>

        </Col>

        <Col md={5}>

          <Card>

            <Card.Body>

              <h3>Order Summary</h3>

              <hr />

              {cart.map((item, index) => (
                <div key={index} className="mb-3">

                  <h6>{item.name}</h6>

                  <p className="mb-0">
                    ₹{item.price} × {item.quantity || 1}
                  </p>

                  <p>
                    Subtotal: ₹
                    {item.price * (item.quantity || 1)}
                  </p>

                </div>
              ))}

              <hr />

              <h4>
                Total: ₹{totalPrice}
              </h4>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </div>
  );
}

export default CheckoutScreen;