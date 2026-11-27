# Punto 6: Caso de Prueba de API

- **Valores posibles de Estado:** Aprobado / Fallido / Bloqueado / No ejecutado
- **Valores posibles de Automatizado:** No / Planificado / Sí

---

## TC-API-01: Obtener el menú de departamentos de Mercado Libre

| Campo          | Detalle                                                                                                   |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| ID             | TC-API-01                                                                                                 |
| Objetivo       | Validar que el endpoint de Mercado Libre responda correctamente y que la respuesta contenga "departments" |
| Tipo           | Positivo                                                                                                  |
| Prioridad      | Alta                                                                                                      |
| Automatizado   | Sí (Playwright: `tests/api/mercadolibre.spec.ts`)                                                         |
| Precondiciones | Acceso a internet                                                                                         |
| Herramienta    | Postman (manual) / Playwright + TypeScript (automatizado)                                                 |

### Request

| Campo         | Detalle                                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------------------------- |
| Método        | GET                                                                                                                   |
| URL           | https://www.mercadolibre.com.ar/menu/departments                                                                      |
| Headers       | Headers de navegador agregados manualmente (ver tabla siguiente). Sin ellos, el endpoint responde 403 (ver Hallazgos) |
| Autenticación | No requiere                                                                                                           |
| Parámetros    | Ninguno                                                                                                               |
| Body          | Ninguno                                                                                                               |

**Headers utilizados en Postman:**

| Key             | Value                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- |
| User-Agent      | `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36` |
| Accept          | `application/json, text/plain, */*`                                                                                     |
| Accept-Language | `es-AR,es;q=0.9`                                                                                                        |

### Ejemplo del request (cURL)

Request mínimo, sin headers de navegador. Reproduce el hallazgo H-01 (responde 403):

```bash
curl -i -X GET "https://www.mercadolibre.com.ar/menu/departments"
```

### Escenario

```gherkin
Given el endpoint "GET /menu/departments" de Mercado Libre está disponible
And el request incluye los headers de navegador
When se envía el request
Then el código de estado es 200
And la respuesta es un JSON con la propiedad "departments"
And "departments" es una lista no vacía
```

### Resultado esperado

| Campo                   | Detalle                                                                                                                    |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Código de estado        | 200                                                                                                                        |
| Content-Type            | `application/json`                                                                                                         |
| Estructura de respuesta | Objeto JSON con las claves `departments` (array), `landings` (array), `more_categories` (objeto) y `high_priority` (array) |
| Contenido validado      | La respuesta contiene la propiedad `departments` y es una lista con al menos un elemento                                   |

### Tests en Postman (pestaña Scripts → Post-response)

```javascript
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response has deparments property", function () {
  const body = pm.response.json();
  pm.expect(body).to.have.property("departments");
});

pm.test("Deparments is non-empty list", function () {
  const body = pm.response.json();
  pm.expect(body.departments).to.be.an("array");
  pm.expect(body.departments.length).to.be.above(0);
});
```

### Ejecución (se completa al correr el caso)

| Campo                     | Detalle                                                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Resultado real            | Sin headers de navegador: 403 con un body HTML de bloqueo. Con headers de navegador: 200 con un JSON que contiene `departments` (lista no vacía). Los 3 tests de Postman pasan |
| Código de estado obtenido | 403 (sin headers) / 200 (con headers)                                                                                                                                          |
| Tiempo de respuesta       | 178 ms                                                                                                                                                                         |
| Estado                    | Aprobado (con observaciones: ver Hallazgos)                                                                                                                                    |
| Fecha                     | 26/11/2026                                                                                                                                                                     |
| Evidencia                 | [postman-403.png](postman-403.png) (sin headers) y [postman-200.png](postman-200.png) (con headers + tests). Ver sección Evidencia                                             |
| Bug asociado              | N/A                                                                                                                                                                            |

### Evidencia

**Request sin headers de navegador (403):**

![postman-403.png](postman-403.png)

**Request con headers de navegador (200) y tests de Postman:**

![postman-200.png](postman-200.png)

### Hallazgos

| ID   | Hallazgo                                    | Detalle                                                                                                                                                                                                                                           |
| ---- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H-01 | Bloqueo a clientes que no son navegador     | Con un request mínimo (Postman o cURL sin headers de navegador), el endpoint responde **403** con un body **HTML**, no JSON. Esto indica una capa de protección delante de la aplicación. Desde el navegador responde 200 con JSON.               |
| H-02 | No es una API pública documentada           | El endpoint pertenece al sitio web (lo usa el menú de categorías) y no forma parte de la API oficial de Mercado Libre (`api.mercadolibre.com`). No tiene documentación ni contrato garantizado, por lo que puede cambiar sin aviso.               |
| H-03 | Categoría duplicada                         | La categoría `MLA1002` "Televisores" aparece dos veces: como hija de "Electrónica, Audio y Video" y como categoría propia dentro del mismo departamento.                                                                                          |
| H-04 | Datos incompletos en subcategorías          | Los `children_categories` de `MLA1002` no tienen `name` y su `permalink` es solo `"#menu=categories"`.                                                                                                                                            |
| H-05 | Playwright obtiene 200 sin headers manuales | El test automatizado no agrega headers. Aun así obtiene 200 porque el fixture `request` hereda la configuración del proyecto (`devices['Desktop Chrome']` / `devices['Desktop Firefox']`), que envía el User-Agent de un navegador de escritorio. |

### Riesgos para la automatización

- El test depende de headers de navegador para obtener 200. Si la protección cambia, el test puede fallar por motivos externos a la aplicación bajo prueba (ver sección 13 del Test Plan).
- Si los headers incluyen cookies o datos de sesión, no deben commitearse: se manejan con variables de entorno (`.env`).
