import React from 'react'
import { Card, Container, Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'

const ItemDetail = ({ product }) => {
    const handleAddToCart = (quantity) => {
        console.log(`Agregando ${quantity} unidades de ${product.name} al carrito`)
        // Aquí se implementará la lógica para agregar al carrito
    }

    if (!product) {
        return (
            <Container className="mt-5">
                <div className="text-center">
                    <h2>Producto no encontrado</h2>
                    <Link to="/" className="btn btn-primary">
                        Volver al catálogo
                    </Link>
                </div>
            </Container>
        )
    }

    return (
        <Container className="mt-5">
            <Row>
                <Col md={6}>
                    <Card>
                        <Card.Img 
                            variant="top" 
                            src={product.img} 
                            alt={product.name}
                            style={{ height: '400px', objectFit: 'cover' }}
                        />
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="h-100">
                        <Card.Body className="d-flex flex-column">
                            <Card.Title className="h2">{product.name}</Card.Title>
                            <Card.Text className="text-muted mb-3">
                                Categoría: <span className="text-capitalize">{product.category}</span>
                            </Card.Text>
                            <Card.Text className="h4 text-primary mb-3">
                                ${product.price},00
                            </Card.Text>
                            <Card.Text className="mb-4">
                                {product.description}
                            </Card.Text>
                            <Card.Text className="mb-3">
                                <strong>Stock disponible:</strong> {product.stock} unidades
                            </Card.Text>
                            
                            <div className="mt-auto">
                                <ItemCount 
                                    stock={product.stock}
                                    onAdd={handleAddToCart}
                                />
                            </div>
                            
                            <div className="mt-3">
                                <Link to="/" className="btn btn-outline-secondary me-2">
                                    Volver al catálogo
                                </Link>
                                <Link to={`/category/${product.category}`} className="btn btn-outline-primary">
                                    Ver más {product.category}
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ItemDetail
