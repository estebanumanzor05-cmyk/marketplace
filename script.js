let productos = [
    {id:1,nombre:"Producto A",precio:20,imagen:"https://picsum.photos/300"},
    {id:2,nombre:"Producto B",precio:35,imagen:"https://picsum.photos/301"},
    {id:3,nombre:"Producto C",precio:50,imagen:"https://picsum.photos/302"}
]

let contenedor = document.getElementById("productos")

productos.forEach(p=>{
    let card = document.createElement("div")
    card.className = "card"
    card.innerHTML = `
    <img src="${p.imagen}">
    <h3>${p.nombre}</h3>
    <p>$${p.precio}</p>
    <a href="producto.html?id=${p.id}">Ver</a>
    `
    contenedor.appendChild(card)
})
