function generarFactura() {
    let nombre = document.getElementById("nombre").value;
    let idCliente = document.getElementById("identificacion").value;
    let email = document.getElementById("correo").value;
    let telefono = document.getElementById("celular").value;
    let equipos = parseInt(document.getElementById("numEq").value);
    let dias = parseInt(document.getElementById("diasA").value);
    let diasExtras = parseInt(document.getElementById("diasE").value);
    let opcion = document.getElementById("opcion").value;
    
    
    if(!nombre){
        alert("ingresa un nombre");
        return;
    }
    if (!idCliente) {
        alert("Debe ingresar un ID de cliente");
        return;
    }
       if (!email) {
        alert("Debe ingresar un email");
        return;
    }
       if (!telefono) {
        alert("Debe ingresar un telefono");
        return;
    }
    if (equipos < 2 || dias <= 0 || diasExtras < 0) {
        alert("No se permiten números negativos y mínimo son 2 equipos.");
        return;
    }

    if (!opcion) {
        alert("Seleccione un tipo de servicio");
        return;
    }

    let precioDia = 35000;

    let totalBase = equipos * dias * precioDia;

    let ajuste = 0;

    if (opcion === "fuera") {
        ajuste = totalBase * 0.05;
    }

    if (opcion === "establecimiento") {
        ajuste = -(totalBase * 0.05);
    }

  
    let recargoExtras = totalBase * (diasExtras * 0.02);

    let total = totalBase + ajuste + recargoExtras;

    alert(
        "nombre: " + nombre + "\n" +
        "ID Cliente: " + idCliente + "\n" +
        "email: " + email + "\n" +
        "telefono: " + telefono + "\n" +
        "Equipos: " + equipos + "\n" +
        "Días iniciales: " + dias + "\n" +
        "Días extra: " + diasExtras + "\n" +
        "Tipo servicio: " + opcion + "\n" +
        "Total a pagar: $" + total
    );
}