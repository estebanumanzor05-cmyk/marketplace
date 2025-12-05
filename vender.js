let form = document.getElementById("form-vender")

form.addEventListener("submit",e=>{
    e.preventDefault()
    let n = document.getElementById("nombre").value
    let p = document.getElementById("precio").value
    let img = document.getElementById("imagen").value
    alert("Producto publicado: " + n)
})