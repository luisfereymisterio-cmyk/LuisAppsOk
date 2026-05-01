# Takt Line

Juego web educativo para representar el takt time en una linea de produccion.

## Como publicarlo con GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube estos archivos y carpetas en la raiz del repositorio:
   - `index.html`
   - `src/app.js`
   - `src/styles.css`
   - `.nojekyll`
   - `README.md`
3. En GitHub, entra a `Settings` > `Pages`.
4. En `Build and deployment`, selecciona:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Guarda los cambios.

GitHub generara una URL parecida a:

```text
https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/
```

## Que representa el juego

El jugador ajusta operadores, ritmo de alimentacion e inspeccion de calidad para acercar el ciclo real al takt time. El HUD muestra demanda, entregas, WIP, atraso, scrap y score.

## Ejecutarlo localmente

Abre `index.html` directamente en el navegador.
