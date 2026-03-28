import React from 'react';
import { Container, Row, Col, Stack, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-5 pb-4 mt-5">
            <Container>
                <Row className="gy-4">
                    {/* Section 1: Brand & About */}
                    <Col lg={4} md={6}>
                        <h5 className="fw-bold mb-4 text-primary">Tech Store</h5>
                        <p className="text-secondary" style={{ lineHeight: '1.8' }}>
                            Your one-stop destination for the latest premium gadgets and tech accessories.
                            Quality products, fast delivery, and 24/7 support.
                        </p>
                    </Col>

                    {/* Section 2: Quick Links */}
                    <Col lg={2} md={6}>
                        <h5 className="fw-bold mb-4">Quick Links</h5>
                        <Nav className="flex-column">
                            <Link to="/" className="text-secondary text-decoration-none mb-2 hover-white">Home</Link>
                            <Link to="/cart" className="text-secondary text-decoration-none mb-2">My Cart</Link>
                            <Link to="/about" className="text-secondary text-decoration-none mb-2">About Us</Link>
                            <Link to="/contact" className="text-secondary text-decoration-none mb-2">Contact</Link>
                        </Nav>
                    </Col>

                    {/* Section 3: Categories */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-4">Categories</h5>
                        <ul className="list-unstyled text-secondary">
                            <li className="mb-2">Laptops & PCs</li>
                            <li className="mb-2">Smartphones</li>
                            <li className="mb-2">Accessories</li>
                            <li className="mb-2">Smart Watches</li>
                        </ul>
                    </Col>

                    {/* Section 4: Contact Info */}
                    <Col lg={3} md={6}>
                        <h5 className="fw-bold mb-4">Get In Touch</h5>
                        <Stack gap={2} className="text-secondary">
                            <div className="d-flex align-items-center">
                                <span className="me-2">📍</span> 123 Tech Street, Egypt
                            </div>
                            <div className="d-flex align-items-center">
                                <span className="me-2">📞</span> +20 123 456 789
                            </div>
                            <div className="d-flex align-items-center">
                                <span className="me-2">✉️</span> support@techstore.com
                            </div>
                        </Stack>
                    </Col>
                </Row>

                <hr className="my-5 border-secondary" />

                {/* Bottom Footer */}
                <Row className="align-items-center">
                    <Col md={6} className="text-center text-md-start text-secondary small">
                        © 2026 Tech Store. All rights reserved. Designed with ❤️
                    </Col>
                    <Col md={6} className="text-center text-md-end mt-3 mt-md-0">
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;