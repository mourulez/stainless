# Stainless

Base en JavaScript para un prototipo móvil 3D con Vite 8.4.2 y Three.js 0.187.0 (r187). El ejemplo muestra un cubo que gira y un botón para pausar y reanudar la animación.

## Desarrollo y prueba desde el móvil

Necesitas Node.js 20.19+ en la rama 20, o Node.js 22.12 o posterior, y un navegador con WebGL 2.

```sh
npm ci
npm run dev
```

1. Conecta el ordenador y el móvil a la misma red local.
2. Deja abierto el servidor y abre en el móvil la dirección `Network` que muestra Vite, por ejemplo `http://192.168.1.25:5173`.
3. Comprueba que aparece el cubo, que puedes pausar y reanudar la animación y que la escena se adapta al girar el móvil. Si el móvil tiene activada la opción de reducir movimiento, el cubo empieza en pausa.

Si Windows solicita permiso de red para Node.js, permite el acceso para redes privadas. En PowerShell puedes usar `npm.cmd` en lugar de `npm` si la política de ejecución bloquea `npm.ps1`.

## Compilación local

```sh
npm run build
npm run preview
```

`dist/` contiene el HTML, CSS y JavaScript estáticos con Three.js incluido. Puedes servir esa carpeta desde un servidor HTTP estático. Tras instalar las dependencias, el proyecto funciona sin conexión a Internet ni recursos de CDN.

[Guía de Vite](https://vite.dev/guide/) · [Instalación de Three.js](https://threejs.org/manual/pages/installation.html) · [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
