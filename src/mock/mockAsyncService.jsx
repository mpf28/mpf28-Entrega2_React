// Estructura simple que van a tener los archivos de los productos

const productos =[
    {
        id:'S01',
        name:'Buzo',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:25,
        price:5000,
        img:'https://i.postimg.cc/sDdFbqJJ/serigrafia-01.png',
        category:'serigrafia'
    },
     {
        id:'S02',
        name:'Bolsa bn',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:300,
        img:'https://i.postimg.cc/fRC6tLQH/serigrafia-02.png',
        category:'serigrafia'
    },
     {
        id:'S03',
        name:'Bolsa cool',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:10,
        price:3400,
        img:'https://i.postimg.cc/hjzw51zw/serigrafia-03.png',
        category:'serigrafia'
    },
     {
        id:'S04',
        name:'Bolsa craf',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/cLxzSStf/serigrafia-04.png',
        category:'serigrafia'
    },
    {
        id:'B01',
        name:'Sol',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/hj5y8z2r/bordado-01.png', 
        category:'bordado'
    },
    {
        id:'B02',
        name:'Dino',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/gk8pJm05/bordado-02.png',
        category:'bordado'
    },
    {
        id:'L01',
        name:'Super Mario',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/Sx4hY32K/laser-01.png',
        category:'grabado laser'
    },
    {
        id:'L02',
        name:'Metales',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/sxGnTj8R/laser-02.png',
        category:'grabado laser'
    },
    {
        id:'L03',
        name:'Madera',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam rerum at, assumenda enim quae nulla.',
        stock:15,
        price:500,
        img:'https://i.postimg.cc/vHrRyhqw/laser-03.png',
        category:'grabado laser'
    },
]

let error = false
export const getProducts = () => {
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(error){
                reject('Hubo un error, intente mas tarde')
            }else{
                resolve(productos)
            }
        }, 2000)
    })
}

export const getOneProduct = (id)=>{
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            let prod = productos.find((prod)=> prod.id === id)
            resolve(prod)
        },2000)
    })
}