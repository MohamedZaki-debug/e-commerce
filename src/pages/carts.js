import React from 'react';
import { Container, Table, Button, Card, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Ensure the names in {} match exactly what you sent from App.js
const Cart = ({ cartItems = [], removeFromCart }) => {

    // Safe calculation to prevent 'reduce' errors
    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);

    return (
        <Container className="py-5 mt-5">
            <h2 className="mb-4 fw-bold">Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <Card className="text-center p-5 shadow-sm border-0 bg-light rounded-4">
                    <Card.Body>
                        <div className="mb-4" style={{ fontSize: '60px' }}>🛒</div>
                        <h3 className="fw-bold">Your cart is empty</h3>
                        <Link to="/">
                            <Button variant="primary" className="mt-3 px-5 rounded-pill shadow">Shop Now</Button>
                        </Link>
                    </Card.Body>
                </Card>
            ) : (
                <Row className="g-4">
                    <Col lg={8}>
                        <Card className="shadow-sm border-0 rounded-3 overflow-hidden">
                            <Table responsive hover className="mb-0">
                                <thead className="bg-dark text-white">
                                    <tr>
                                        <th className="py-3 px-4">Product</th>
                                        <th className="py-3">Price</th>
                                        <th className="py-3 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item, index) => (
                                        <tr key={index} className="align-middle">
                                            <td className="py-4 px-4 fw-bold">{item.name}</td>
                                            <td className="text-primary fw-semibold">{item.price} EGP</td>
                                            <td className="text-center">
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    className="rounded-pill px-3"
                                                    // Calling the function passed from App.js
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card>
                    </Col>

                    <Col lg={4}>
                        <Card className="shadow-sm border-0 p-4 bg-light rounded-3 shadow">
                            <h4 className="fw-bold mb-4">Summary</h4>
                            <div className="d-flex justify-content-between mb-4 h4 fw-bold">
                                <span>Total:</span>
                                <span className="text-primary">{totalPrice} EGP</span>
                            </div>
                            <Button
                                variant="success"
                                size="lg"
                                className="w-100 fw-bold py-3 rounded-pill shadow"
                                onClick={() => alert('Order Success!')}
                            >
                                Checkout Now
                            </Button>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

export default Cart;