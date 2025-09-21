import '../css/ItemListContainer.css'
import { useState, useEffect } from "react"
import { getProducts } from "../mock/mockAsyncService"
import ItemList from "./ItemList"
import { useParams } from "react-router-dom"

const ItemListContainer = ({mensaje}) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const { type } = useParams()
    
    console.log('categoria: ', type)
    
    useEffect(() => {
        setLoading(true)
        getProducts()
            .then((res) => {
                if(type){
                    //filtrar por categoría
                    setData(res.filter((prod) => prod.category === type))
                } else {
                    //type es undefined y no filtro
                    setData(res)
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false))
        //tiene que estar a la escucha del cambio de categoria
    }, [type])

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        )
    }

    return(
        <div className="container mt-4">
            <h1 className="text-center mb-4">
                {mensaje} 
                {type && <span className="text-capitalize"> - {type}</span>}
            </h1>
            <ItemList data={data} />
        </div>
    )
}
export default ItemListContainer