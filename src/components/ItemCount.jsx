import React, { useState } from 'react'
import { Button } from 'react-bootstrap'

const ItemCount = ({ stock, initial = 1, onAdd }) => {
    const [count, setCount] = useState(initial)

    const handleIncrement = () => {
        if (count < stock) {
            setCount(count + 1)
        }
    }

    const handleDecrement = () => {
        if (count > 1) {
            setCount(count - 1)
        }
    }

    const handleAddToCart = () => {
        onAdd(count)
    }

    return (
        <div className="item-count">
            <div className="count-controls d-flex align-items-center mb-3">
                <Button 
                    variant="outline-secondary" 
                    onClick={handleDecrement}
                    disabled={count <= 1}
                    className="me-2"
                >
                    -
                </Button>
                <span className="mx-3">{count}</span>
                <Button 
                    variant="outline-secondary" 
                    onClick={handleIncrement}
                    disabled={count >= stock}
                    className="ms-2"
                >
                    +
                </Button>
            </div>
            <Button 
                variant="primary" 
                onClick={handleAddToCart}
                className="w-100"
            >
                Agregar al carrito
            </Button>
        </div>
    )
}

export default ItemCount
