import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import products from '../data/products'; // تأكد من مسار ملف البيانات

const ProductDetails = ({ addToCart }) => {
    const { id } = useParams();
    // البحث عن المنتج بناءً على الـ ID
    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return (
            <Container className="py-5 text-center">
                <h2>Product not found!</h2>
                <Link to="/">
                    <Button variant="primary" className="mt-3">Back to Home</Button>
                </Link>
            </Container>
        );
    }

    return (
        <Container className="py-5 mt-5">
            <Row className="align-items-center">
                <Col md={6} className="mb-4">
                    <Card className="border-0 shadow-lg overflow-hidden rounded-4">
                        <Card.Img className='p-3'
                            variant="top"
                            src={product.image}
                            alt={product.name}
                            style={{ objectFit: 'cover', height: '500px' }}
                        />
                    </Card>
                </Col>

                {/* الجزء الخاص بتفاصيل المنتج */}
                <Col md={6} className="ps-md-5">
                    <Badge bg="primary" className="mb-2 px-3 py-2 rounded-pill">New Arrival</Badge>
                    <h1 className="display-4 fw-bold mb-3">{product.name}</h1>
                    <h3 className="text-primary fw-bold mb-4 fs-2">{product.price} EGP</h3>

                    <p className="lead text-muted mb-5">
                        Experience premium quality and cutting-edge technology with this {product.name}.
                        Designed for performance and reliability, it’s the perfect addition to your tech collection.
                    </p>

                    <div className="d-grid gap-3 d-md-flex justify-content-md-start">
                        <Button
                            variant="primary"
                            size="lg"
                            className="px-5 py-3 fw-bold rounded-pill shadow"
                            onClick={() => addToCart(product)}
                        >
                            Add to Shopping Cart
                        </Button>
                        <Link to="/">
                            <Button variant="outline-dark" size="lg" className="px-4 py-3 rounded-pill">
                                Back to Store
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-5 p-3 bg-light rounded-3 border">
                        <ul className="list-unstyled mb-0 small text-secondary">
                            <li className="mb-2">✅ Official 1-Year Warranty</li>
                            <li className="mb-2">✅ Free Delivery in 24 Hours</li>
                            <li>✅ 14-Day Return Policy</li>
                        </ul>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;