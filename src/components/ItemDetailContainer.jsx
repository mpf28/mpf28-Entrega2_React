import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getOneProduct } from '../mock/mockAsyncService'
import ItemDetail from './ItemDetail'

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const { id } = useParams()

    useEffect(() => {
        setLoading(true)
        getOneProduct(id)
            .then((res) => {
                setProduct(res)
            })
            .catch((error) => {
                console.error('Error al cargar el producto:', error)
                setProduct(null)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        )
    }

    return <ItemDetail product={product} />
}

export default ItemDetailContainer
