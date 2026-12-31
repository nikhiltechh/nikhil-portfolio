import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

function CartScreen({ cart, setCart }) {

  const increaseQuantity = (index) => {
    setCart(
      cart.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              quantity: (item.quantity || 1) + 1
            }
          : item
      )
    );
  };

  const decreaseQuantity = (index) => {
    setCart(
      cart
        .map((item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                quantity: (item.quantity || 1) - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (index) => {
    setCart(
      cart.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  return (
    <Container className="my-4">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <Row>

          <Col md={8}>

            {cart.map((item, index) => (
              <Card className="mb-3" key={index}>

                <Card.Body>

                  <Row className="align-items-center">

                    <Col md={5}>
                      <h5>{item.name}</h5>

                      <p className="mb-0">
                        Price: ₹{item.price}
                      </p>
                    </Col>

                    <Col md={4}>

                      <Button
                        variant="secondary"
                        className="me-2"
                        onClick={() =>
                          decreaseQuantity(index)
                        }
                      >
                        -
                      </Button>

                      <span>
                        {item.quantity || 1}
                      </span>

                      <Button
                        variant="secondary"
                        className="ms-2"
                        onClick={() =>
                          increaseQuantity(index)
                        }
                      >
                        +
                      </Button>

                    </Col>

                    <Col md={3}>

                      <Button
                        variant="danger"
                        onClick={() =>
                          removeFromCart(index)
                        }
                      >
                        Remove
                      </Button>

                    </Col>

                  </Row>

                </Card.Body>

              </Card>
            ))}

          </Col>

          <Col md={4}>

            <Card>

              <Card.Body>

                <h3>Cart Summary</h3>

                <hr />

                <h4>
                  Total: ₹{totalPrice}
                </h4>

                <LinkContainer to="/checkout">
                  <Button
                    variant="success"
                    className="w-100 mt-3"
                  >
                    Proceed to Checkout
                  </Button>
                </LinkContainer>

              </Card.Body>

            </Card>

          </Col>

        </Row>
      )}

    </Container>
  );
}

export default CartScreen;