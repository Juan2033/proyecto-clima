let formulario = document.querySelector("#formulario");
let resultado = document.querySelector("#resultado");
formulario.addEventListener("submit", buscarClima);

function buscarClima(e) {
    e.preventDefault();

    // Validar campos
    let ciudad = document.querySelector("#ciudad").value;
    let pais = document.querySelector("#pais").value;

    verificarError();

    if (ciudad === "" || pais === "") {
        mostrarError("Debes ingresar un pais y ciudad");
        return;
    } else {
        mostrarExito("Datos validos");
    }

    // Consultar API
    mostrarResultados(ciudad, pais);


}

function mostrarError(error) {
    let div = document.createElement("div");
    div.classList.add("bg-red-500", "text-white", "text-sm", "p-2", "rounded", "mt-5");

    let p = document.createElement("p");
    p.classList.add("text-center", "text-white");
    p.textContent = error;

    div.appendChild(p);

    formulario.appendChild(div);

}

function mostrarExito(exito) {
    let div = document.createElement("div");
    div.classList.add("bg-green-500", "text-white", "text-sm", "p-2", "rounded", "mt-5");

    let p = document.createElement("p");
    p.classList.add("text-center", "text-white");
    p.textContent = exito;

    div.appendChild(p);

    formulario.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 2000);

}

function verificarError() {
    let ref = document.querySelector(".bg-red-500");
    if (ref) {
        ref.remove();
    }
}

function mostrarResultados(ciudad, pais) {
    let addId = "90295b02e09a2ff2622e1c4be5c7da92";
    let url = `https://api.openweathermap.org/geo/1.0/direct?q=${ciudad},${pais}&appid=${addId}`

    
    spinner();

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => {
            limpiartHtml();
            if (datos.length === 0) {
                mostrarError("No se encontro la ciudad");
                return;
            }
            mostrarClima(datos);
        })
}

function mostrarClima(datos) {
    let addId = "90295b02e09a2ff2622e1c4be5c7da92";

    let lat = datos[0].lat;
    let lon = datos[0].lon;

    let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${addId}&units=metric&lang=es`;    

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => {
            limpiartHtml();
            if (datos.cod === "404") {
                mostrarError("No se encontro la ciudad");
                return;
            }
            mostrarResultadosHtml(datos)            
        })
}

function mostrarResultadosHtml(datos) {

    const { main: { temp, temp_max, temp_min } } = datos;

    let centigrados = Math.round(temp);
    let temperatura_max = Math.round(temp_max);
    let temperatura_min = Math.round(temp_min);

    let p = document.createElement("p");
    p.classList.add("font-bold", "text-6xl");
    p.innerHTML = `La temperatura actual es ${centigrados}  &#8451`;

    let p_temp_max = document.createElement("p");
    p_temp_max.classList.add("font-bold", "text-xl");
    p_temp_max.innerHTML = `La temperatura maxima es ${temperatura_max}  &#8451`;

    let p_temp_min = document.createElement("p");
    p_temp_min.classList.add("font-bold", "text-xl");
    p_temp_min.innerHTML = `La temperatura minima es ${temperatura_min}  &#8451`;

    let div = document.createElement("div");
    div.classList.add("text-white", "text-center");
    div.append(p, p_temp_max, p_temp_min);

    resultado.appendChild(div);      
    

}

function limpiartHtml() {
    while (resultado.firstChild) {
        resultado.removeChild(resultado.firstChild);
    }
}

function spinner() {
    let spinner = document.createElement("div");
    spinner.classList.add("sk-cube-grid");
    spinner.innerHTML = `
        <div class="sk-cube sk-cube1"></div>
        <div class="sk-cube sk-cube2"></div>
        <div class="sk-cube sk-cube3"></div>
        <div class="sk-cube sk-cube4"></div>
        <div class="sk-cube sk-cube5"></div>
        <div class="sk-cube sk-cube6"></div>
        <div class="sk-cube sk-cube7"></div>
        <div class="sk-cube sk-cube8"></div>
        <div class="sk-cube sk-cube9"></div>       
    `
    resultado.appendChild(spinner);

}