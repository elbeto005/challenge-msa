# Punto 1: Test Plan

- **Identificador:** demo_web_shop_001 v1.0
- **Autor:** Alberto Pérez
- **Fecha:** 25/11/26
- **Plantilla:** basada en IEEE 829

## 1. Introducción:

Este test plan pretende probar los flujos “Registro”, “Inicio de sesión (Login)” y “Carrito de compra” de la aplicación Demo Web Shop. Se probarán estos flujos principales del objeto de prueba con el objetivo de comprobar el buen funcionamiento de los mismos. Las pruebas se realizarán usando Google Chrome y Mozilla Firefox, por contar con motores diferentes además de ser compatibles de forma nativa con Playwright.

También se incluyen pruebas de API: una prueba documentada y un test automatizado contra el servicio de Mercado Libre solicitado por el ejercicio.

## 2. Ítem a probar:

- Aplicación Web: Demo Web Shop de Tricentis (https://demowebshop.tricentis.com/).
- Servicio web: Mercado Libre, endpoint GET (https://www.mercadolibre.com.ar/menu/departments)
- Sitio alternativo para el bug report (solo si no se detecta una falla en Demo Web Shop): https://shop.qaautomationlabs.com/

## 3. Funcionalidades a probar:

### Registro:

- Crear un nuevo registro.
- Validaciones de campos de registro.
- Creación de usuarios únicos (no se permite un email ya registrado).
- Validar datos del nuevo usuario creado.

### Login:

- Login exitoso.
- Login fallido.
- Check “Remember me”.
- Recuperación de contraseña (solo hasta el mensaje de confirmación en pantalla).
- Logout.

### Carrito de compras:

- Agregar elementos al carrito de compras.
- Conteo de elementos en el carrito de compras.
- Consultar carrito.
- Modificar la cantidad de un producto existente
- Eliminar un elemento del carrito.
- Iniciar flujo de checkout.
- Completar compra.

### API:

- Validar que la respuesta del endpoint de Mercado Libre contenga “departments”.

## 4. Funcionalidades que no se prueban:

| Función                                             | Motivo                                                                                        |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Wishlist                                            | No es un objetivo de este plan y podrá ser abordada en otra entrega.                          |
| Barra de búsqueda                                   | Fuera de alcance por tiempo y por prioridad del challenge.                                    |
| Community poll                                      | Las encuentas a los cliente quedan fuera porque no son la funcionalidad core de la aplicación |
| Newsletter, comparación de productos, gift cards    | No forman parte de los flujos solicitados.                                                    |
| My account (Salvo validar datos del usuario creado) | No forma parte de los flujos solicitados.                                                     |
| Pagos reales                                        | El sitio es una demo, el checkout se completa con los métodos de pago de prueba que ofrece.   |

**Tipos de prueba fuera de alcance:** pruebas no funcionales (performance, seguridad, accesibilidad, usabilidad). Quedan fuera por tiempo y prioridad del challenge

## 5. Enfoque o estrategia:

Se usará un testing exploratorio funcional en los flujos a ser probados para entender cómo funcionan. Una vez completado, se generarán casos de prueba para las suites de Smoke y Regresión.

Para diseñar los casos se aplicarán las siguientes técnicas:

- **Partición de equivalencia:** por ejemplo, emails válidos e inválidos en registro y login.
- **Valores límite:** por ejemplo, el largo mínimo de la contraseña en el registro (6 caracteres: se prueban 5, 6 y 7)

Primero, los tests serán ejecutados de forma manual. Los casos que generen más trabajo repetitivo y variantes serán automatizados con Playwright con TypeScript.
Las pruebas de API se realizarán primero de forma manual con Postman y luego se automatizarán con Playwright

## 6. Criterios de aprobación o falla:

| Severidad | Descripción                                                                           |
| --------- | ------------------------------------------------------------------------------------- |
| Crítica   | Bloquea un flujo principal sin alternativa (Ejemplo: no se puede completar la compra) |
| Alta      | Afecta un flujo principal, pero existe una alternativa.                               |
| Media     | Afecta una funcionalidad secundaria o un mensaje es incorrecto.                       |
| Baja      | Problema visual o de texto que no afecta la funcionalidad                             |

Una funcionalidad se considera “Aprobada” cuando cumple con todos los criterios:

- El 100% de los casos de prueba designados como críticos pasan
- No hay bugs de severidad crítica ni alta abiertos.
- Un máximo de 1 bug de severidad media abierto.
- Hay como máximo 3 bugs de severidad baja abiertos.

## 7. Criterios de suspensión y reanudación:

- **Suspensión:** las pruebas se suspenden si el sitio o la aplicación que se está probando no es accesible o presenta baja estabilidad. Se considerará baja estabilidad cuando ocurran más de 3 timeouts o errores 500 en un lapso de 30 minutos.

- **Reanudación:** las pruebas se reanudarán una vez que el sitio se considere estable. Existe la posibilidad de que las pruebas deban ser ejecutadas desde el principio si ya estaban avanzadas. Esto queda a criterio del tester.

## 8. Entregables:

- Este Test Plan.
- Casos de prueba de Login y Carrito de Compras.
- Estrategia de suites de Smoke y Regresión con su justificación.
- Bug report de una falla detectada.
- Pasos para realizar pruebas de API y un caso de prueba de API documentado.
- Un reporte con todos los casos de prueba ejecutados: cuántos pasaron, cuántos fallaron y los bugs derivados de las fallas.
- Repositorio de GitHub con el framework de automatización y un README.
- Reporte HTML de Playwright con capturas de pantalla de los tests fallidos.
- Chats completos con la IA utilizada, en la carpeta docs.

## 9. Tareas de testing:

- Análisis de requisitos
- Diseño de casos de prueba
- Preparación de datos de prueba
- Ejecución de casos de prueba
- Reporte de bugs encontrados.
- Pruebas de API.
- Automatización de pruebas.

## 10. Ambiente y herramientas:

- **Navegadores:** Google Chrome y Mozilla Firefox, ambos sobre macOS
- **Gestión de casos de prueba, datos de prueba y reportes de bugs:** documentos Markdown en la carpeta docs del repositorio.
- **Pruebas de API manuales:** Postman.
- **Framework de automatización:** Playwright con TypeScript.
- **Reportería:** Playwright HTML Reporter, con capturas de pantalla automáticas ante fallas.
- **Control de versiones y entrega:** Git y GitHub.

## 11. Datos de prueba:

- Como el registro no permite emails repetidos, los usuarios se crean con un email único generado con timestamp (Ejemplo: `qa.alberto+1730009@test.com`).
- Para los casos de login se usará un usuario creado previamente durante la preparación de datos.

## 12. Cronograma:

El challenge tiene un plazo de 72 horas.

- **Día 1 (25/11/26):**
  - Análisis de requisitos.
  - Diseño de casos de prueba.
  - Preparación de datos de prueba.
  - Ejecución de casos de prueba.
  - Reporte de bugs.

- **Día 2 (26/11/26):**
  - Creación de framework de trabajo con Playwright.
  - Automatización de casos de prueba.
  - Pruebas de API (manual y automatizada).

- **Día 3 (27/11/26):**
  - Configuración de reportería y capturas de pantalla.
  - README y revisión final de la documentación.
  - Entrega del repositorio.

## 13. Riesgos y contingencias:

| Riesgo                                                                                                                          | Contingencia                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Problemas de conectividad para llegar al sitio.                                                                                 | Usar dispositivos que ofrecen redes móviles o, en el peor de los casos, ir a un lugar con una conexión a internet estable. |
| Caída total del sitio a probar.                                                                                                 | Esperar a que el sitio esté disponible para continuar con las pruebas (ver criterios de suspensión)                        |
| Ambiente público y compartido: otras personas usan el sitio, los datos pueden cambiar o resetear y no se controlan los deploys. | Crear datos propios en cada ejecución y no depender de datos existentes.                                                   |
| Emails ya registrados en el sitio                                                                                               | Generar emails únicos con timestamp                                                                                        |
| La recuperación de la contraseña no envía el email real                                                                         | Validar solo el mensaje de confirmación en pantalla y dejarlo documentado como limitación                                  |
| El endpoint de Mercado Libre puede cambiar o bloquear peticiones automatizadas                                                  | Documentar la respuesta obtenida y el comportamiento observado                                                             |

## 14. Aprobaciones:

El tester Alberto Pérez aprueba este test plan y, al trabajar solo, es responsable de todas las tareas de testing.
