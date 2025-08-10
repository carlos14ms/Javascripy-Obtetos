let empleados = [];

function Empleado(legajo,nombre,apellido,fnacimiento,cargo){
    this.legajo = legajo;
    this.nombre = nombre;
    this.apellido = apellido;
    this.fnacimiento= fnacimiento;
    this.cargo = cargo;
}

function agregarEmpleado(){
   let elementoLegajo = document.getElementById("inputLegajo").value;
   let elementoNombre = document.getElementById("inputNombre").value;
   let elementoApellido = document.getElementById("inputApellido").value;
   let elementoFnacimiento = document.getElementById("inputFnacimiento").value;
   let elementoCargo = document.getElementById("inputCargo").value;

   let nuevoEmpleado = new Empleado(elementoLegajo,elementoNombre,elementoApellido,elementoFnacimiento,elementoCargo);

    empleados.push(nuevoEmpleado);
    console.log(empleados);
    limpiarCampos();
}

function mostrarEmpleados(){
    let listado = '';
    for(nuevoEmpleado of empleados){
        for(let prop in nuevoEmpleado ){
            listado = listado + prop.toUpperCase() + ": " + nuevoEmpleado[prop]+ ","
        }
        listado = listado + "\n";
        alert(listado);
    }
    
}

function limpiarCampos(){
    document.getElementById("inputLegajo").value = "";
    document.getElementById("inputNombre").value = "";
    document.getElementById("inputApellido").value = "";
    document.getElementById("inputFnacimiento").value = "";
    document.getElementById("inputCargo").value = "";

}