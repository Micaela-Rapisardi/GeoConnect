# GeoConnect

**GeoConnect** es una aplicación web de análisis territorial desarrollada con **SAPUI5 Freestyle** y **SAP Cloud Application Programming Model (CAP)**. El proyecto integra una interfaz de usuario basada en SAP Fiori con un servicio backend que expone datos mediante **OData V4**.

La aplicación presenta indicadores demográficos de Argentina a través de filtros por jurisdicción, tarjetas de indicadores y gráficos interactivos.

**Los datos utilizados son ficticios y tienen fines exclusivamente demostrativos.**

## Demo online

- **Aplicación:** https://geoconnect-fwg9.onrender.com
- **Repositorio:** https://github.com/Micaela-Rapisardi/GeoConnect

La aplicación está desplegada en Render y puede consultarse directamente desde el navegador, sin necesidad de una cuenta de GitHub.

## Funcionalidades

- Visualización de indicadores demográficos de Argentina.
- Consulta de información por jurisdicción.
- Filtros para explorar los datos.
- Gráficos interactivos para facilitar la interpretación de indicadores.
- Consumo de información desde un servicio OData V4.
- Interfaz responsiva desarrollada con SAPUI5.

## Arquitectura del proyecto

El proyecto utiliza una arquitectura desacoplada, separando la aplicación frontend del servicio backend.

### Frontend – `/geoconnect`

Aplicación desarrollada con **SAPUI5 Freestyle**, utilizando el patrón arquitectónico MVC (Model-View-Controller).

Características principales:
- XML Views.
- JavaScript (ES6+).
- SAPUI5 y SAP Fiori.
- Modelo de datos OData V4.
- UI5 Tooling.

### Backend – `/odata-service`

Servicio desarrollado con **Node.js y SAP CAP**, responsable de modelar y exponer los datos mediante servicios OData V4.

Tecnologías y componentes:
- SAP Cloud Application Programming Model (CAP).
- Core Data Services (CDS).
- OData V4.
- SQLite en memoria para el entorno demostrativo.
- Datos de prueba cargados desde archivos CSV.

### Análisis cartográfico – `/cartografia`

Carpeta que contiene dos documentos desarrollados en formato **Quarto Markdown (`.qmd`)**, orientados al análisis y procesamiento de información geográfica.

Incluye trabajos vinculados con datos cartográficos y fuentes oficiales del **Instituto Geográfico Nacional (IGN) de Argentina**, integrando herramientas de análisis territorial y documentación reproducible.

## Stack tecnológico

| Área | Tecnologías |
|---|---|
| Frontend | SAPUI5, SAP Fiori, XML Views, JavaScript, HTML5, CSS3 |
| Backend | Node.js, SAP CAP, CDS |
| Servicios | OData V4 |
| Base de datos | SQLite |
| Herramientas | Visual Studio Code, UI5 Tooling, npm, Git y GitHub |
| Despliegue | Render |

## Cómo ejecutar el proyecto localmente

### Requisitos previos

- Node.js.
- npm.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Micaela-Rapisardi/GeoConnect.git
cd GeoConnect
```

### 2. Iniciar el backend

Abrir una terminal en la carpeta raíz del proyecto y ejecutar:

```bash
cd odata-service
npm install
npm start
```

El servicio OData estará disponible en:

`http://localhost:4004`

### 3. Iniciar el frontend

Abrir una segunda terminal desde la carpeta raíz del proyecto y ejecutar:

```bash
cd geoconnect
npm install
npm run start-local
```

La aplicación estará disponible en:

`http://localhost:8080/test/flp.html#app-preview`

## Despliegue

El proyecto cuenta con dos servicios desplegados en Render:

- **Frontend:** aplicación SAPUI5 publicada como sitio estático.
- **Backend:** servicio SAP CAP publicado como Web Service.

La comunicación entre ambos módulos se realiza mediante OData V4.

## Contexto de desarrollo

GeoConnect fue desarrollado como proyecto de portfolio para aplicar y profundizar conocimientos en el ecosistema SAP, especialmente en **SAPUI5, SAP Fiori y SAP CAP**.

El desarrollo integra conocimientos de análisis territorial y gestión de datos geoespaciales con tecnologías de desarrollo web y servicios empresariales.
