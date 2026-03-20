# 🌤️ Proyecto Clima

Aplicación web para consultar el clima actual de cualquier ciudad del mundo, construida con HTML, CSS y JavaScript vanilla.

## 🚀 Demo
> Próximamente en Netlify

## 🛠️ Tecnologías
- HTML5
- CSS3 + Tailwind CSS
- JavaScript ES6+
- [OpenWeatherMap API](https://openweathermap.org/)

## ⚙️ Funcionalidades
- Búsqueda de clima por ciudad y país
- Muestra temperatura actual, mínima y máxima
- Validación de campos del formulario
- Mensajes de error y éxito
- Spinner de carga durante la consulta

## 📁 Estructura
```
proyecto-clima/
├── index.html
├── css/
│   ├── styles.css
│   └── tailwind.min.css
└── js/
    └── app.js
```

## ▶️ Cómo ejecutar
1. Clona el repositorio
```bash
   git clone https://github.com/Juan2033/proyecto-clima.git
```
2. Abre `index.html` en tu navegador o usa Live Server en VSCode

## 📌 Funciones principales (`app.js`)
| Función | Descripción |
|---|---|
| `buscarClima()` | Maneja el submit del formulario |
| `mostrarClima()` | Renderiza los datos del clima |
| `mostrarError()` | Muestra mensaje de error |
| `spinner()` | Activa/desactiva el loader |
| `limpiarHTML()` | Limpia el contenedor de resultados |

## ⚠️ Nota de seguridad
La API key está hardcodeada en `app.js`. Para producción se recomienda moverla a una variable de entorno o servidor intermedio.

## 🔧 Mejoras futuras
- [ ] Mostrar ícono y descripción del clima
- [ ] Soporte para múltiples idiomas y unidades
- [ ] Mover API key al servidor
- [ ] Manejo de errores en el `catch` del fetch

## 👨‍💻 Autor
**Juan Camilo** — [GitHub](https://github.com/Juan2033)
