import React from "react";
import { Card, Button, Row, Col, Container } from 'react-bootstrap';
import products from "../data/products";
import { Link } from "react-router-dom";

export default function Home({ addToCart }) {
    return (
        <>
            {/* Hero Section */}

            <div className="bg-dark text-white p-5 mb-4 shadow-lg text-center">
                <Container>
                    <h1 className="display-4 fw-bold mb-3">Welcome to Tech Store</h1>
                    <p className="lead fs-4">
                        Discover the latest in technology with premium products,
                        exclusive deals, and fast delivery right to your door.
                    </p>

                    {/* الكلام الجديد اللي طلبته فوق الزرار */}
                    <p className="text-secondary mt-4 mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        From high-performance laptops to the latest smartphones, we bring you
                        the world's top brands with official warranties and 24/7 customer support.
                        Join thousands of satisfied tech enthusiasts today.
                    </p>

                    <Button variant="primary" size="lg" className="px-5 py-2 fw-bold shadow" href="#products-section">
                        Shop Now
                    </Button>
                </Container>
            </div>

            <Container className="mt-4">
                <h2 className="mb-4 text-center pt-4 pb-4" id="products-section">Our Products</h2>
                <Row>
                    {products.map(product => (
                        <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
                            <Card className="h-100 shadow-sm border-0">
                                <Link to={`/product/${product.id}`}>
                                    <Card.Img className="p-2"
                                        variant="top"
                                        src={product.image}
                                        style={{ height: '200px', objectFit: 'cover' }}
                                    />
                                </Link>
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{product.name}</Card.Title>
                                    <Card.Text className="fw-bold text-primary">
                                        {product.price} EGP
                                    </Card.Text>
                                    <Button
                                        variant="primary"
                                        className="mt-auto"
                                        onClick={() => addToCart(product)}
                                    >
                                        Add to Cart
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </>
    );
}