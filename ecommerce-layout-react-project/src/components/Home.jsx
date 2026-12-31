import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Home({ cart, setCart }) {

  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.name === product.name
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? {
                ...item,
                quantity: (item.quantity || 1) + 1
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);
    }
  };

  const removeFromCart = (index) => {
    setCart(
      cart.filter((_, itemIndex) => itemIndex !== index)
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

  return (
    <Container>

      <h1 className="my-4">
        Latest Products
      </h1>

      <Row className="g-4">

        {/* Product 1 */}

        <Col xs={12} sm={6} md={3}>

          <Card className="h-100">

            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"
              style={{
                height: "250px",
                objectFit: "cover"
              }}
            />

            <Card.Body className="d-flex flex-column">

              <Card.Title>
                Product 1
              </Card.Title>

              <Card.Text>
                ₹999
              </Card.Text>

              <Button
                variant="primary"
                className="mt-auto"
                onClick={() =>
                  addToCart({
                    name: "Product 1",
                    price: 999
                  })
                }
              >
                Add to Cart
              </Button>

            </Card.Body>

          </Card>

        </Col>


        {/* Product 2 */}

        <Col xs={12} sm={6} md={3}>

          <Card className="h-100">

            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"
              style={{
                height: "250px",
                objectFit: "cover"
              }}
            />

            <Card.Body className="d-flex flex-column">

              <Card.Title>
                Product 2
              </Card.Title>

              <Card.Text>
                ₹1,499
              </Card.Text>

              <Button
                variant="primary"
                className="mt-auto"
                onClick={() =>
                  addToCart({
                    name: "Product 2",
                    price: 1499
                  })
                }
              >
                Add to Cart
              </Button>

            </Card.Body>

          </Card>

        </Col>


        {/* Product 3 */}

        <Col xs={12} sm={6} md={3}>

          <Card className="h-100">

            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop"
              style={{
                height: "250px",
                objectFit: "cover"
              }}
            />

            <Card.Body className="d-flex flex-column">

              <Card.Title>
                Product 3
              </Card.Title>

              <Card.Text>
                ₹799
              </Card.Text>

              <Button
                variant="primary"
                className="mt-auto"
                onClick={() =>
                  addToCart({
                    name: "Product 3",
                    price: 799
                  })
                }
              >
                Add to Cart
              </Button>

            </Card.Body>

          </Card>

        </Col>


        {/* Product 4 */}

        <Col xs={12} sm={6} md={3}>

          <Card className="h-100">

            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=500&fit=crop"
              style={{
                height: "250px",
                objectFit: "cover"
              }}
            />

            <Card.Body className="d-flex flex-column">

              <Card.Title>
                Product 4
              </Card.Title>

              <Card.Text>
                ₹1,999
              </Card.Text>

              <Button
                variant="primary"
                className="mt-auto"
                onClick={() =>
                  addToCart({
                    name: "Product 4",
                    price: 1999
                  })
                }
              >
                Add to Cart
              </Button>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* Cart Items */}

      <h3 className="mt-5">
        Cart Items:{" "}
        {cart.reduce(
          (total, item) =>
            total + (item.quantity || 1),
          0
        )}
      </h3>


      {cart.map((item, index) => (

        <div
          key={index}
          className="mb-3"
        >

          <p>
            {item.name} - ₹{item.price} ×{" "}
            {item.quantity || 1}
          </p>

          <Button
            variant="secondary"
            className="me-2"
            onClick={() =>
              decreaseQuantity(index)
            }
          >
            -
          </Button>

          <span className="me-2">
            {item.quantity || 1}
          </span>

          <Button
            variant="secondary"
            className="me-2"
            onClick={() =>
              addToCart(item)
            }
          >
            +
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              removeFromCart(index)
            }
          >
            Remove
          </Button>

        </div>

      ))}

    </Container>
  );
}

export default Home;