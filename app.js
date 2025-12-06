const inputTarea = document.getElementById('input-tareas');
const boton = document.querySelector('button');
const listaTareas = document.getElementById('lista-tareas');

function agregarTareas(){
    if (inputTarea.value){
        // creamos el contenedor de la tarea
        let tareaNueva = document.createElement('div');
        tareaNueva.classList.add('tarea');
        //creamos el texto
        let texto = document.createElement('p');
        texto.innerText= inputTarea.value;
        tareaNueva.appendChild(texto);

        //creamos los iconos
        let iconos = document.createElement('div');
        iconos.classList.add('iconos');
        tareaNueva.appendChild(iconos);

        //creamos sus iconos internos..
        let iconoCompletado = document.createElement('i');
        iconoCompletado.classList.add("bi", "bi-check-circle-fill",'icono-completado');
        let iconoEliminado = document.createElement('i');
        iconoEliminado.classList.add('bi', 'bi-trash3-fill','icono-eliminado');
        iconos.append(iconoCompletado,iconoEliminado);
        
        listaTareas.appendChild(tareaNueva);
        iconoCompletado.addEventListener('click', completarTarea)
        iconoEliminado.addEventListener('click',eliminarTarea);
        inputTarea.value = '';
    
    } else{
        alert('por favor ingrese una tarea.')
    }



}

function completarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    tarea.classList.toggle('completada');
};

function eliminarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    tarea.remove();

};

boton.addEventListener('click', agregarTareas)

inputTarea.addEventListener('keydown',(e)=>{
    if (e.key === 'Enter'){
        agregarTareas();
    }
});


