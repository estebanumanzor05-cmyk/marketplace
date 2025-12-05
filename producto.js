let params = new URLSearchParams(window.location.search)
let id = params.get("id")

let productos = [
    {id:1,nombre:"Producto A",precio:20,imagen:"https://picsum.photos/300"},
    {id:2,nombre:"Producto B",precio:35,imagen:"https://picsum.photos/301"},
    {id:3,nombre:"Producto C",precio:50,imagen:"https://picsum.photos/302"}
]

let p = productos.find(x=>x.id==id)

let cont = document.getElementById("producto-detalle")

cont.innerHTML = `
<img src="${p.imagen}">
<h2>${p.nombre}</h2>
<h3>$${p.precio}</h3>
<p>Descripción del producto.</p>
`