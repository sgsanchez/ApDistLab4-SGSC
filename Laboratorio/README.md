# Laboratorio: Manejo de Logs

API de ejemplo con Express, Winston, rotacion diaria de archivos y Morgan.

- **Universidad de las Fuerzas Armadas - ESPE**
- **Estudiante:** Santiago Geovanny Sanchez Camacho
- **Asignatura:** Aplicaciones Distribuidas | NRC 37869 | Practica 4
- **Fecha:** 2 de diciembre de 2026
- **Repositorio:** https://github.com/sgsanchez/ApDistLab4-SGSC.git

## Reanudar el proyecto

Abre PowerShell en esta carpeta. Despues de reiniciar el equipo, ejecuta:

```powershell
npm.cmd install
npm.cmd start
```

La API queda disponible en `http://localhost:3000`. Detenla con `Ctrl+C`.

## Rutas y comandos

- `GET /`: estado de la API.
- `GET /users`: lista de usuarios.
- `GET /users/1`: consulta por identificador.
- `GET /users/abc`: prueba de identificador invalido (400).
- `GET /users/99`: error simulado (500).
- `GET /logs/resumen`: conteo de niveles del archivo diario mas reciente.
- `npm.cmd test`: prueba de humo de las rutas y del resumen.
- `npm.cmd run logs`: imprime una tabla con el conteo del log mas reciente.

Las solicitudes pueden incluir la cabecera `X-Session-Id` para asociar los logs a una sesion.
Los archivos se guardan en `logs/`: `application-YYYY-MM-DD.log`, `errors.log` y `exceptions.log`.
Las evidencias reales de la practica se guardan en `../Entregables/evidencias/`.