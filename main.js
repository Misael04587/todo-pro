let input = document.getElementById("taskinput");
let boton = document.getElementById("taskbtn");
let contenedor = document.getElementById("tasklist");
let todos = document.getElementById("all");
let total = document.getElementById("totalCount");
let pendientesCount = document.getElementById("pendingCount");
let pendientes = document.getElementById("pending");
let completadas = document.getElementById("completed");
let completadasCount = document.getElementById("completedCount");

let taras = [];
let pendien = 0;
let contador = 0;
let completas = 0;










todos.addEventListener("click", function() {
    contenedor.innerHTML = "";
    todos.classList.add("activo");
    pendientes.classList.remove("activo");
    completadas.classList.remove("activo");
    if (taras.length === 0) {
        let mensaje = document.createElement("p");
        mensaje.textContent = "No hay tareas disponibles.";
        contenedor.appendChild(mensaje);
    }
    taras.forEach((tareaObj, idx) => {
        let li = document.createElement("li");
        li.textContent = tareaObj.texto;
        li.classList.add("task-item");
        if (tareaObj.hecho) li.classList.add("task-itemhecho");
        let span = document.createElement("span");
        span.textContent = " X";
        span.classList.add("delete-btn");
        li.appendChild(span);
        contenedor.appendChild(li);

        span.addEventListener("click", function() {
            taras.splice(idx, 1);
            li.remove();
            // Recalcular pendientes y total
            contador = taras.length;
            pendien = taras.filter(t => !t.hecho).length;
            completas = taras.filter(t => t.hecho).length;
            completadasCount.textContent = `${completas}`;
            pendientesCount.textContent = `${pendien}`;
            total.textContent = `${contador}`;
            localStorage.setItem("pendientes", JSON.stringify(pendien));
            localStorage.setItem("total", JSON.stringify(contador));
            localStorage.setItem("tareas", JSON.stringify(taras));
        });

        li.addEventListener("click", function() {
            tareaObj.hecho = !tareaObj.hecho;
            li.classList.toggle("task-itemhecho");
            // Recalcular pendientes y completadas
            pendien = taras.filter(t => !t.hecho).length;
            completas = taras.filter(t => t.hecho).length;
            pendientesCount.textContent = `${pendien}`;
            completadasCount.textContent = `${completas}`;
            localStorage.setItem("tareas", JSON.stringify(taras));
            localStorage.setItem("completadas", JSON.stringify(completas));
        });
    });


    // Recalcular pendientes y total al final
    contador = taras.length;
    completas = taras.filter(t => t.hecho).length;
    pendien = taras.filter(t => !t.hecho).length;
    completadasCount.textContent = `${completas}`;
    pendientesCount.textContent = `${pendien}`;
    total.textContent = `${contador}`;
    localStorage.setItem("completadas", JSON.stringify(completas));
    localStorage.setItem("total", JSON.stringify(contador));
    localStorage.setItem("pendientes", JSON.stringify(pendien));
    localStorage.setItem("tareas", JSON.stringify(taras));

    
    contador = taras.length;
    total.textContent = `${contador}`;
    localStorage.setItem("total", JSON.stringify(contador));
    localStorage.setItem("tareas", JSON.stringify(taras));
});
















pendientes.addEventListener("click", function() {
    contenedor.innerHTML = "";
    pendientes.classList.add("activo");
    todos.classList.remove("activo");
    completadas.classList.remove("activo");
    if (taras.filter(t => !t.hecho).length === 0) {
        let mensaje = document.createElement("p");
        mensaje.textContent = "No hay tareas pendientes.";
        contenedor.appendChild(mensaje);
    }
    taras.forEach(function(tareaObj, idx) {
        if (!tareaObj.hecho) {
            let li = document.createElement("li");
            li.textContent = tareaObj.texto;
            li.classList.add("task-item");
            let span = document.createElement("span");
            span.textContent = " X";
            span.classList.add("delete-btn");
            li.appendChild(span);
            contenedor.appendChild(li);

            span.addEventListener("click", function() {
            taras.splice(idx, 1);
            li.remove();
            // Recalcular pendientes y total
            completas = taras.filter(t => t.hecho).length;
            contador = taras.length;
            pendien = taras.filter(t => !t.hecho).length;
            completadasCount.textContent = `${completas}`;
            pendientesCount.textContent = `${pendien}`;
            total.textContent = `${contador}`;
            localStorage.setItem("completadas", JSON.stringify(completas));
            localStorage.setItem("pendientes", JSON.stringify(pendien));
            localStorage.setItem("total", JSON.stringify(contador));
            localStorage.setItem("tareas", JSON.stringify(taras));
        });

            li.addEventListener("click", function() {
                tareaObj.hecho = !tareaObj.hecho;
                li.classList.toggle("task-itemhecho");
                // Recalcular pendientes
            pendien = taras.filter(t => !t.hecho).length;
            pendientesCount.textContent = `${pendien}`;
            localStorage.setItem("tareas", JSON.stringify(taras));
            });
        }
    });


});














completadas.addEventListener("click", function() {
    contenedor.innerHTML = "";
    completadas.classList.add("activo");
    todos.classList.remove("activo");
    pendientes.classList.remove("activo");
    if (taras.filter(t => t.hecho).length === 0) {
        let mensaje = document.createElement("p");
        mensaje.textContent = "No hay tareas completadas.";
        contenedor.appendChild(mensaje);
    }

    taras.forEach(function(tareaObj, idx) {
        if (tareaObj.hecho) {
            let li = document.createElement("li");
            li.textContent = tareaObj.texto;
            li.classList.add("task-item");
            li.classList.add("task-itemhecho");
            let span = document.createElement("span");
            span.textContent = " X";
            span.classList.add("delete-btn");
            li.appendChild(span);
            contenedor.appendChild(li);

            span.addEventListener("click", function() {
            taras.splice(idx, 1);
            li.remove();
            // Recalcular pendientes y total
            completas = taras.filter(t => t.hecho).length;
            contador = taras.length;
            pendien = taras.filter(t => !t.hecho).length;
            completadasCount.textContent = `${completas}`;
            pendientesCount.textContent = `${pendien}`;
            total.textContent = `${contador}`;
            localStorage.setItem("completadas", JSON.stringify(completas));
            localStorage.setItem("pendientes", JSON.stringify(pendien));
            localStorage.setItem("total", JSON.stringify(contador));
            localStorage.setItem("tareas", JSON.stringify(taras));         
});
            li.addEventListener("click", function() {
                tareaObj.hecho = !tareaObj.hecho;
                li.classList.toggle("task-itemhecho");
                // recalcular completas
            completas = taras.filter(t => t.hecho).length;
            completadasCount.textContent = `${completas}`;
            localStorage.setItem("tareas", JSON.stringify(taras));
            });
        }} );
});











boton.addEventListener("click", function() {
    let tarea = input.value;
    if(tarea === "") {
        let mensaje = document.createElement("p");
        mensaje.textContent = "Por favor ingresa una tarea válida.";
        mensaje.style.color = "red";
        contenedor.appendChild(mensaje);
        setTimeout(() => {
            mensaje.remove();
        }, 2000);
        return;
    }
    contenedor.innerHTML = "";
    taras.push({ texto: tarea, hecho: false });
    input.value = "";


    taras.forEach((tareaObj, idx) => {
        let li = document.createElement("li");
        li.textContent = tareaObj.texto;
        li.classList.add("task-item");
        if (tareaObj.hecho) li.classList.add("task-itemhecho");
        let span = document.createElement("span");
        span.textContent = " X";
        span.classList.add("delete-btn");
        li.appendChild(span);
        contenedor.appendChild(li);

        span.addEventListener("click", function() {
            taras.splice(idx, 1);
            li.remove();
            // Recalcular pendientes y total
            contador = taras.length;
            pendien = taras.filter(t => !t.hecho).length;
            pendientesCount.textContent = `${pendien}`;
            total.textContent = `${contador}`;
            localStorage.setItem("pendientes", JSON.stringify(pendien));
            localStorage.setItem("total", JSON.stringify(contador));
            localStorage.setItem("tareas", JSON.stringify(taras));
        });

        li.addEventListener("click", function() {
            tareaObj.hecho = !tareaObj.hecho;
            li.classList.toggle("task-itemhecho");
            // Recalcular pendientes
            pendien = taras.filter(t => !t.hecho).length;
            completas = taras.filter(t => t.hecho).length;
            completadasCount.textContent = `${completas}`;
            pendientesCount.textContent = `${pendien}`;
            localStorage.setItem("tareas", JSON.stringify(taras));
        });
    });

    // Recalcular pendientes y total al final
    contador = taras.length;
    pendien = taras.filter(t => !t.hecho).length;
    pendientesCount.textContent = `${pendien}`;
    total.textContent = `${contador}`;
    localStorage.setItem("total", JSON.stringify(contador));
    localStorage.setItem("pendientes", JSON.stringify(pendien));
    localStorage.setItem("tareas", JSON.stringify(taras));

    
    contador = taras.length;
    total.textContent = `${contador}`;
    localStorage.setItem("total", JSON.stringify(contador));
    localStorage.setItem("tareas", JSON.stringify(taras));
});













window.addEventListener("load", function() {
    let tareasGuardadas = JSON.parse(localStorage.getItem("tareas"));
    let contadorGuardado = JSON.parse(localStorage.getItem("total"));
    let pendientesGuardadas = JSON.parse(localStorage.getItem("pendientes"));
    let completasGuardadas = JSON.parse(localStorage.getItem("completadas"));
    if (!completasGuardadas) completasGuardadas = 0;
    if (!tareasGuardadas) tareasGuardadas = [];
    if (!contadorGuardado) contadorGuardado = 0;
    if (!pendientesGuardadas) pendientesGuardadas = 0;
    contenedor.innerHTML = "";
    tareasGuardadas.forEach(function(tareaObj, idx) {
        let li = document.createElement("li");
        li.textContent = tareaObj.texto;
        li.classList.add("task-item");
        if (tareaObj.hecho) li.classList.add("task-itemhecho");
        let span = document.createElement("span");
        span.textContent = " X";
        span.classList.add("delete-btn");
        li.appendChild(span);
        contenedor.appendChild(li);

        span.addEventListener("click", function() {
            li.remove();
            tareasGuardadas.splice(idx, 1);
            contadorGuardado--;
            if (!tareaObj.hecho) {
                pendientesGuardadas--;
                pendientesCount.textContent = `${pendientesGuardadas}`;
                localStorage.setItem("pendientes", JSON.stringify(pendientesGuardadas));
            }
            total.textContent = `${contadorGuardado}`;
            localStorage.setItem("total", JSON.stringify(contadorGuardado));
            localStorage.setItem("tareas", JSON.stringify(tareasGuardadas));
        });

        li.addEventListener("click", function() {
            tareaObj.hecho = !tareaObj.hecho;
            li.classList.toggle("task-itemhecho");
             pendien = taras.filter(t => !t.hecho).length;
            pendientesCount.textContent = `${pendien}`;
            localStorage.setItem("tareas", JSON.stringify(taras));
            localStorage.setItem("tareas", JSON.stringify(tareasGuardadas));
        });
    });
    taras = tareasGuardadas;
    contador = contadorGuardado;
    pendien = pendientesGuardadas;
    completas = completasGuardadas;
    completadasCount.textContent = `${completas}`;
    pendientesCount.textContent = `${pendien}`;
    total.textContent = `${contador}`;
});

