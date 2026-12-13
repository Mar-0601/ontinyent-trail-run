# ⛰️ ONTINYENT TRAIL CLUB

Web informativa de **ONTINYENT TRAIL CLUB**, un club ficticio de trail running situado en Ontinyent, en la comarca de la Vall d'Albaida.

El proyecto tiene como objetivo presentar el club, dar a conocer sus actividades, consultar los horarios de entrenamiento y conocer al equipo de monitores.

## 🌿 Características

- Página de inicio con imagen principal y llamada a la acción.
- Menú de navegación responsive con desplegable de actividades.
- Sección de actividades con tarjetas dinámicas.
- Indicador de plazas disponibles o actividad completa.
- Tabla semanal con los horarios de entrenamiento.
- Presentación del equipo de monitores.
- Pie de página con información de contacto.
- Diseño adaptable a móviles, tablets y ordenadores.

## 🛠️ Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap 5

## 📁 Estructura del proyecto

```text
src/
└── app/
    ├── components/
    │   ├── navbar/
    │   ├── inicio/
    │   ├── actividades/
    │   ├── horarios/
    │   ├── monitores/
    │   ├── tarjeta-monitor/
    │   └── footer/
    ├── app.ts
    └── app.html
```

## 🚀 Instalación y ejecución

1. Clonar el repositorio:

```bash
git https://github.com/Mar-0601/ontinyent-trail-run.git
```

2. Entrar en la carpeta del proyecto:

```bash
cd ontinyent-trail-run
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
ng serve
```

5. Abrir el navegador en:

```text
http://localhost:4200/
```

## 📱 Diseño responsive

La web utiliza el sistema de rejilla de Bootstrap para adaptar sus secciones a diferentes tamaños de pantalla.

## 🧩 Conceptos de Angular utilizados

- Componentes standalone.
- Comunicación entre componentes mediante `@Input()`.
- Directiva de control de flujo `@for`.
- Directiva de control de flujo `@if`.
- Interpolación de datos.
- Enlace de propiedades (*property binding*).

## 👩‍💻 Autora

Proyecto realizado como actividad práctica del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).

**ONTINYENT TRAIL CLUB — Corre. Explora. Supera tus límites.**