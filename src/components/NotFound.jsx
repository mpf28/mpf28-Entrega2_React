import React from 'react'
import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <Container className="text-center mt-5">
            <div className="py-5">
                <h1 className="display-1 text-muted">404</h1>
                <h2 className="mb-4">Página no encontrada</h2>
                <p className="lead mb-4">
                    Lo sentimos, la página que estás buscando no existe.
                </p>
                <Link to="/" className="btn btn-primary btn-lg">
                    Volver al inicio
                </Link>
            </div>
        </Container>
    )
}

export default NotFound
