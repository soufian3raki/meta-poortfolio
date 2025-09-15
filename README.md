# Portafolio Personal - Soufiane

Este es un proyecto de portafolio personal desarrollado como ejercicio del curso **React Avanzado** de Meta. La aplicación es una página web de una sola página (SPA) que muestra información sobre mí, mis proyectos destacados y un formulario de contacto.

## Descripción

La aplicación de portafolio incluye las siguientes secciones:

- **Header**: Navegación con enlaces sociales externos y navegación interna a las secciones de la página, con animación de scroll.
- **Landing Section**: Presentación personal con avatar, saludo y descripción breve.
- **Projects Section**: Muestra proyectos destacados en tarjetas con imágenes, títulos, descripciones y enlaces.
- **Contact Me Section**: Formulario de contacto con validación usando Formik y Yup, incluyendo alertas de éxito/error.
- **Footer**: Pie de página simple.

## Características

- **Diseño Responsivo**: Utiliza Chakra UI para un diseño adaptativo que funciona en dispositivos móviles, tabletas y desktop.
- **Animaciones**: Incluye animación de header basada en el scroll y efectos hover en las tarjetas de proyectos.
- **Formulario Interactivo**: Validación en tiempo real del formulario de contacto con manejo de estados de carga y respuestas.
- **Navegación Suave**: Scroll suave a las secciones al hacer clic en los enlaces de navegación.
- **Accesibilidad**: Componentes semánticos y soporte para navegación por teclado.

## Tecnologías Utilizadas

- **React**: Biblioteca principal para la construcción de la interfaz de usuario.
- **Chakra UI**: Framework de componentes para el diseño y la responsividad.
- **Formik**: Para el manejo de formularios y validación.
- **Yup**: Esquema de validación para Formik.
- **FontAwesome**: Iconos para enlaces sociales y elementos visuales.
- **React Scripts**: Herramientas de construcción y desarrollo.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd poortfolio
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia la aplicación en modo desarrollo:
   ```bash
   npm start
   ```

   La aplicación se ejecutará en [http://localhost:3000](http://localhost:3000).

## Uso

- Navega por las secciones usando el header.
- Explora los proyectos destacados en la sección de proyectos.
- Completa el formulario de contacto para enviar un mensaje (simulado).

## Estructura del Proyecto

```
poortfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── LandingSection.js
│   │   ├── ProjectsSection.js
│   │   ├── Card.js
│   │   ├── ContactMeSection.js
│   │   └── Footer.js
│   ├── hooks/
│   │   └── useSubmit.js
│   ├── context/
│   │   └── alertContext.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Contribución

Este proyecto es un ejercicio educativo. Si deseas contribuir:

1. Haz un fork del proyecto.
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
3. Haz commit de tus cambios (`git commit -am 'Agrega nueva funcionalidad'`).
4. Push a la rama (`git push origin feature/nueva-funcionalidad`).
5. Abre un Pull Request.

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.

## Créditos

- Desarrollado como parte del curso **React Avanzado** de Meta.
- Utiliza librerías de código abierto como Chakra UI, Formik y FontAwesome.