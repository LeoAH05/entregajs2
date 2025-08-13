 let terror = [{nombre: "Stephen King", titulo: "It", precio: 15000},
    {nombre: "Stephen King", titulo: "Si te gusta la oscuridad", precio: 30000},
    {nombre: "Stephen King", titulo: "Cementerio de animales", precio: 10000},
    {nombre: "Stephen King", titulo: "El misterio de salem lot", precio: 10000},
    {nombre: "Paul Tremblay", titulo: "Desaparicion en la roca del diablo", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "Una cabeza llena de fantasmas", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "La cancion del superviviente", precio: 15000},
    {nombre: "Stephen Chbosky", titulo: "Amigo imaginario", precio: 40000},
    {nombre: "Neil Gaiman", titulo: "Coraline", precio: 5000},
  ]; 

  let fantasia = [{nombre: "George R. R. Martin", titulo: "Fuego y sangre.", precio: 50000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, la comunidad del anillo.", precio: 15000},
    {nombre: "Stephen King", titulo: "Cuentos de hadas", precio: 25000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, Las dos torres", precio: 15000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, El retorno del rey", precio: 15000},
    {nombre: "Neil Gaiman", titulo: "El oceano al final del camino", precio: 10000},
    {nombre: "Liliana Badoc", titulo: "Los dias del venado", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias del fuego", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias de la sombra", precio: 15000},
  ]; 

  let cienciaFiccion = [{nombre: "Stephen King", titulo: "11/22/63", precio: 30000},
    {nombre: "Frank Herbert", titulo: "Duna", precio: 10000},
    {nombre: "George Orwell", titulo: "1984", precio: 5000},
    {nombre: "George RR Martin", titulo: "Una cancion para Lya", precio: 10000},
    {nombre: "George RR Martin", titulo: "Viajeros de la noche", precio: 10000},
    {nombre: "Agustina Bazterrica", titulo: "Cadaver exiquisito", precio: 20000},
    {nombre: "Margaret Atwood", titulo: "El cuento de la criada", precio: 30000},
    {nombre: "George Orwell", titulo: "Rebelion en la granja", precio: 5000},
    {nombre: "Margaret Atwood", titulo: "Oryx y Crake", precio: 20000},
  ]; 

   /* console.log(terror);
   console.log(fantasia);
   console.log(cienciaFiccion);
    */

let todosLosLibros = [...terror, ...fantasia, ...cienciaFiccion];

const carritoDiv = document.querySelector(".carrito");
let carrito = []; 

document.querySelector("form.d-flex").addEventListener("submit", function(e) {
    e.preventDefault();
    let busqueda = document.querySelector("input[type=search]").value.toLowerCase();

    let resultados = todosLosLibros.filter(libro =>
        libro.titulo.toLowerCase().includes(busqueda) ||
        libro.nombre.toLowerCase().includes(busqueda)
    );

    mostrarResultados(resultados);
});

function mostrarResultados(lista) {
    const contenedor = document.getElementById("resultados");
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron resultados</p>";
        return;
    }

    const ul = document.createElement("ul");
    ul.classList.add("list-group");

    lista.forEach(libro => {
        const li = document.createElement("li");
        li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

        li.innerHTML = `
            <span>
                <strong>${libro.titulo}</strong> — ${libro.nombre} — $${libro.precio}
            </span>
            <button class="btn btn-sm btn-primary btn-agregar">Comprar</button>
        `;

        ul.appendChild(li);
    });

    contenedor.appendChild(ul);
    activarBotones();
}

function activarBotones() {
    document.querySelectorAll(".btn-agregar").forEach(boton => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            const item = e.target.closest("li").querySelector("strong").textContent;
            const libro = todosLosLibros.find(l => l.titulo === item);

            const productoExistente = carrito.find(p => p.titulo === libro.titulo);

            if (productoExistente) {
                productoExistente.cantidad++;
            } else {
                carrito.push({...libro, cantidad: 1});
            }

            mostrarCarrito();
        });
    });
}

function mostrarCarrito() {
    carritoDiv.innerHTML = "";
    if (carrito.length === 0) {
        carritoDiv.innerHTML = "<p>El carrito está vacío</p>";
        return;
    }

    const ul = document.createElement("ul");
    ul.classList.add("list-group");

    let total = 0;

    carrito.forEach((libro, index) => {
        total += libro.precio * libro.cantidad;

        const li = document.createElement("li");
        li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
        li.innerHTML = `
            <span>
                ${libro.titulo} — ${libro.nombre} — $${libro.precio} x ${libro.cantidad}
            </span>
            <button class="btn btn-sm btn-danger btn-eliminar">Eliminar</button>
        `;
        ul.appendChild(li);
    });

    carritoDiv.appendChild(ul);

   
    const totalDiv = document.createElement("div");
    totalDiv.classList.add("mt-2", "fw-bold");
    totalDiv.textContent = `Total: $${total}`;
    carritoDiv.appendChild(totalDiv);

    document.querySelectorAll(".btn-eliminar").forEach((btn, index) => {
        btn.addEventListener("click", () => {
            carrito.splice(index, 1);
            mostrarCarrito();
        });
    });
}

   


  

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".pedidos");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        
        const datosPedido = {
            nombre: form.nombre.value.trim(),
            email: form.email.value.trim(),
            telefono: form.telefono.value.trim(),
            mensaje: form.mensaje.value.trim(),
            
        };

        
        let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
        pedidos.push(datosPedido);
        localStorage.setItem("pedidos", JSON.stringify(pedidos));

        alert("Pedido guardado con éxito");

        form.reset(); 
    });
});
