# GeoConnect

Aplicación web empresarial Full-Stack desarrollada sobre el ecosistema **SAP BTP (Business Technology Platform)** que integra interfaces de usuario **SAPUI5 / SAP Fiori** con un backend construido mediante **SAP Cloud Application Programming Model (CAP) en Node.js**.

El proyecto combina módulos de gestión general con visualización e integración de datos cartográficos oficiales provenientes del **Instituto Geográfico Nacional (IGN)** de Argentina.

---

## Arquitectura del Proyecto

El repositorio está organizado como un proyecto multiproyecto compuesto por tres módulos principales:

* **`/odata-service` (Backend - SAP CAP):** Servicio backend desarrollado en **Node.js** con el framework **SAP CAP**, encargado de modelar las entidades (CDS) y exponer APIs estándar **OData** para el consumo de las aplicaciones frontend.
* **`/geoconnect` (Frontend Principal):** Aplicación web construida con **SAPUI5 / SAP Fiori** bajo arquitectura MVC (Model-View-Controller), orientada a la gestión y visualización de datos operativos utilizando datasets genéricos de prueba.
* **`/cartografia` (Módulo Geográfico):** Aplicación frontend en **SAPUI5** enfocada en el manejo y consulta de información territorial y cartográfica estructurada a partir de datos públicos oficiales del **IGN (Instituto Geográfico Nacional)**.

---

## Stack Tecnológico

* **Frontend:** SAPUI5, SAP Fiori, XML Views, JavaScript (ES6+), HTML5, CSS3
* **Backend & Servicios:** Node.js, SAP CAP (Cloud Application Programming Model), CDS (Core Data Services), OData
* **Datos:** Fuentes públicas oficiales (IGN Argentina) y modelos JSON/OData de prueba
* **Herramientas:** SAP Business Application Studio (BAS) / Visual Studio Code, UI5 Tooling, npm

---

## Vista Previa

*(Sugerencia: Crea una carpeta `docs/` en la raíz, guarda 1 o 2 capturas de pantalla de tus apps funcionando y descomenta las líneas de abajo)*

<!-- 
![Vista GeoConnect](./docs/geoconnect-preview.png)
![Vista Cartografía IGN](./docs/cartografia-preview.png)
-->

---

## Cómo ejecutar el proyecto localmente

### Prerrequisitos
* Tener instalado **Node.js** (versión LTS recomendada) y **npm**.

### 1. Clonar el repositorio
```bash
git clone https://github.com
cd GeoConnect
```

### 2. Levantar el servicio Backend (`odata-service`)
Abre una terminal en la carpeta del servicio OData, instala las dependencias e inicia el servidor:
```bash
cd odata-service
npm install
npm start
```

### 3. Levantar las aplicaciones Frontend (`geoconnect` / `cartografia`)
En una nueva terminal, ingresa a la aplicación que desees ejecutar, instala sus dependencias e inicia el entorno local:

**Para GeoConnect:**
```bash
cd geoconnect
npm install
npm start
```

**Para Cartografía:**
```bash
cd cartografia
npm install
npm start
```

---

## Contexto de desarrollo
Proyecto desarrollado como parte de mi especialización técnica en el ecosistema **SAP BTP, SAP Fiori y SAPUI5** (rutas oficiales de **SAP Learning**), aplicando arquitectura desacoplada entre servicios OData en Node.js/CAP e interfaces empresariales responsivas.