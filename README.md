# Laboratorio 4 — Manejo de Logs con Winston, Morgan y Express

**Universidad de las Fuerzas Armadas – ESPE**
Asignatura: Aplicaciones Distribuidas | NRC 37869 | 7mo nivel | Período 202651
Estudiante: **Santiago Geovanny Sánchez Camacho**
Fecha: 2 de diciembre de 2026

---

## Descripción

API REST desarrollada con Node.js y Express que implementa un sistema de registro de eventos
utilizando **Winston** como logger central y **Morgan** para el registro de solicitudes HTTP.
Los registros se almacenan en archivos diarios con rotación, compresión y retención, y pueden
analizarse mediante un script de consola y un endpoint que devuelve un resumen en JSON.

## Objetivos

**Objetivo general**

Implementar un sistema de manejo de logs para una API REST con Express que registre eventos y
solicitudes en distintos niveles, los almacene en archivos con rotación diaria y permita
analizarlos mediante un script y un endpoint con formato JSON.

**Objetivos específicos**

1. Configurar Winston con los niveles `info`, `http`, `debug`, `warn` y `error`, formato con
   timestamp y transportes de consola, archivo diario rotativo y archivo exclusivo de errores.
2. Integrar Morgan a la API para registrar método, URL, código de estado y tiempo de respuesta,
   incluido el manejo de rutas inexistentes y de errores internos.
3. Implementar la lectura y el análisis de los archivos de log en `utils/logReader.js` y exponer
   el resumen por nivel en `GET /logs/resumen`.

## Tecnologías

| Componente | Versión / uso |
| --- | --- |
| Node.js | 26.x |
| Express | 5.x — servidor y rutas |
| Winston | 3.x — logger con niveles y transportes |
| winston-daily-rotate-file | 5.x — rotación diaria de archivos |
| Morgan | 1.x — registro de solicitudes HTTP |
| node:test | Prueba de humo automatizada |

## Estructura del proyecto

```text
Laboratorio/
├── app.js                     # Aplicación Express y middleware de errores
├── package.json               # Dependencias y scripts
├── logger/
│   ├── index.js               # Configuración de Winston y rotación diaria
│   └── morganMiddleware.js    # Morgan redirigido al nivel http
├── routes/
│   ├── users.js               # Rutas con logs info, debug, warn y error
│   └── logs.js                # Endpoint GET /logs/resumen
├── utils/
│   └── logReader.js           # Lectura y resumen del log más reciente
├── scripts/
│   └── demoLogger.js          # Prueba mínima del logger
├── test/
│   └── api.test.js            # Pruebas de rutas, errores y resumen
└── logs/                      # Generado en ejecución (no versionado)
```

## Instalación y ejecución

```powershell
cd Laboratorio
npm install
npm start
```

La API queda disponible en `http://localhost:3000`. Se detiene con `Ctrl+C`.

## Rutas

| Método y ruta | Respuesta | Nivel registrado |
| --- | --- | --- |
| `GET /` | 200 | `info` |
| `GET /users` | 200 | `info` |
| `GET /users/:id` | 200 / 400 / 500 | `debug`, `warn`, `error` |
| `GET /ruta-inexistente` | 404 | `warn` |
| `GET /logs/resumen` | 200 | `http` |

Casos particulares: un identificador no numérico responde **400**; el identificador **99**
genera un error simulado con respuesta **500**.

## Sistema de logs

- **Niveles:** `error`, `warn`, `info`, `http`, `debug`.
- **Archivo diario:** `logs/application-YYYY-MM-DD.log` en formato JSON.
- **Rotación:** compresión, tamaño máximo de 20 MB y retención de 14 días.
- **Errores:** `logs/errors.log` recibe únicamente el nivel `error`.
- **Excepciones:** `logs/exceptions.log`.
- **Sesiones:** la cabecera `X-Session-Id` asocia los registros a una sesión
  (si no se envía se usa `anonymous`).

## Análisis de los logs

```powershell
npm run logs        # muestra la tabla de conteos por nivel
```

```powershell
curl -i http://localhost:3000/logs/resumen
# {"INFO":14,"HTTP":38,"WARN":11,"DEBUG":17,"ERROR":6}
```

El analizador lista los archivos `application-*.log` con `fs.readdirSync`, selecciona el más
reciente por fecha de modificación, lo lee con `fs.readFileSync`, separa el contenido con
`split('\n')`, interpreta cada línea como JSON y cuenta las entradas por nivel. Si no existen
archivos, el endpoint responde 404.

## Pruebas

```powershell
npm test
```

La suite levanta la API en un puerto temporal y verifica las rutas, los códigos 400/404/500,
la cabecera de sesión y el resumen por nivel. Resultado esperado: 1 prueba aprobada.

## Resultados

- Los cinco niveles se registraron correctamente en consola y en el archivo diario.
- Morgan registró cada solicitud con nivel `http` y los errores quedaron en `errors.log`.
- Las rutas respondieron 200, 400, 404 y 500 según el caso y generaron su log correspondiente.
- El lector y `GET /logs/resumen` devolvieron el mismo conteo por nivel del archivo más reciente.
- La prueba automatizada finalizó sin fallos.

## Autor

Santiago Geovanny Sánchez Camacho — Universidad de las Fuerzas Armadas ESPE.
