// ------- FUNCIONES GENERALES -------
function obtener(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function guardar(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ------- INSUMOS -------
function guardarInsumo() {
  if (!document.getElementById("categoria")) return;

  const categoria = document.getElementById("categoria").value;
  const nombre = document.getElementById("nombre").value.trim();
  const precio = parseFloat(document.getElementById("precio").value);
  const color = document.getElementById("color").value.trim();

  if (!categoria || !nombre || !precio || !color) {
    alert("Completá todos los campos");
    return;
  }

  const insumos = obtener("insumos");
  insumos.push({ categoria, nombre, precio, color });
  guardar("insumos", insumos);
  mostrarInsumos();
}

function mostrarInsumos() {
  if (!document.getElementById("lista-materia-prima")) return;

  const insumos = obtener("insumos");

  const mapas = {
    "materia prima": document.getElementById("lista-materia-prima"),
    "accesorios": document.getElementById("lista-accesorios"),
    "herramientas": document.getElementById("lista-herramientas")
  };

  Object.values(mapas).forEach(ul => ul.innerHTML = "");

  insumos.forEach((insumo, i) => {
    const li = document.createElement("li");
    li.textContent = `${insumo.nombre} - $${insumo.precio} - ${insumo.color}`;

    const b = document.createElement("button");
    b.textContent = "❌";
    b.onclick = () => borrarInsumo(i);

    li.appendChild(b);
    mapas[insumo.categoria]?.appendChild(li);
  });
}

function borrarInsumo(i) {
  const insumos = obtener("insumos");
  insumos.splice(i, 1);
  guardar("insumos", insumos);
  mostrarInsumos();
}

// ------- PEDIDOS -------
function guardarPedido() {
  if (!document.getElementById("fecha-pedido")) return;

  const pedido = {
    fecha: document.getElementById("fecha-pedido").value,
    cliente: document.getElementById("cliente").value.trim(),
    producto: document.getElementById("producto-pedido").value.trim(),
    cantidad: parseInt(document.getElementById("cantidad").value),
    entrega: document.getElementById("fecha-entrega").value,
    seña: parseFloat(document.getElementById("seña").value) || 0,
    saldo: parseFloat(document.getElementById("saldo").value) || 0,
    medidas: document.getElementById("medidas").value.trim(),
    estado: document.getElementById("estado").value,
    comentarios: document.getElementById("comentarios").value.trim()
  };

  if (!pedido.fecha || !pedido.cliente || !pedido.producto) {
    alert("Complete los campos requeridos");
    return;
  }

  const pedidos = obtener("pedidos");
  pedidos.push(pedido);
  guardar("pedidos", pedidos);
  mostrarPedidos();
}

function mostrarPedidos() {
  if (!document.getElementById("lista-pedidos")) return;

  const lista = document.getElementById("lista-pedidos");
  const pedidos = obtener("pedidos");

  lista.innerHTML = "";

  pedidos.forEach((p, i) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${p.fecha}</strong> - ${p.cliente} - ${p.producto}<br>
      Cantidad: ${p.cantidad} - Estado: ${p.estado}<br>
      Entrega: ${p.entrega}<br>
      <em>${p.comentarios}</em>
    `;

    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.onclick = () => borrarPedido(i);

    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function borrarPedido(i) {
  const pedidos = obtener("pedidos");
  pedidos.splice(i, 1);
  guardar("pedidos", pedidos);
  mostrarPedidos();
}

// Inicializa lo que corresponda
mostrarInsumos();
mostrarPedidos();
