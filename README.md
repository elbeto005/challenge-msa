# Challenge QA – Manual + Automation

Challenge de QA sobre [Tricentis Demo Web Shop](https://demowebshop.tricentis.com).

- **Sección 1 (QA manual):** test plan, casos de prueba, suites de smoke y regresión, bug report y pruebas de API. Ver la carpeta [`docs`](docs).
- **Sección 2 (automatización):** tests de UI y de API con **Playwright + TypeScript**, usando el patrón Page Object Model.

## Tecnologías

- [Playwright Test](https://playwright.dev) 1.65 con TypeScript
- Navegadores: Chromium (la versión incluida en Playwright) y Firefox
- [dotenv](https://github.com/motdotla/dotenv) para la configuración por entorno
- Reporte HTML con capturas de pantalla automáticas cuando un test falla

## Estructura del proyecto

```
challenge-msa/
├── api/                    # Clientes de API
│   └── MercadoLibreClient.ts
├── config/
│   └── env.ts              # Lee el .env y define valores por defecto
├── docs/                   # Entregables de la Sección 1 y chats con la IA
├── pages/                  # Page Objects (POM)
│   ├── home.page.ts
│   ├── login.page.ts
│   ├── register.page.ts
│   └── shopping-cart.page.ts
├── tests/
│   ├── api/                # Tests de API
│   │   └── mercadolibre.spec.ts
│   └── ui/                 # Tests de UI
│       ├── cart.spec.ts
│       ├── login.spec.ts
│       └── register.spec.ts
├── utils/
│   └── test-data.ts        # Generador de datos de prueba (usuarios únicos)
├── .env.example
└── playwright.config.ts
```

## Requisitos previos

- [Node.js](https://nodejs.org) 18 o superior (desarrollado con Node 24)
- npm
- Git

## Instalación

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/elbeto005/challenge-msa.git
   cd challenge-msa
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Instalar los navegadores de Playwright (Chromium y Firefox):

   ```bash
   npx playwright install chromium firefox
   ```

4. (Opcional) Crear el archivo `.env` a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

   Si el `.env` no existe, se usan las URLs por defecto definidas en `config/env.ts`, así que los tests corren igual sin este paso.

| Variable   | Descripción                        | Valor por defecto                   |
| ---------- | ---------------------------------- | ----------------------------------- |
| `BASE_URL` | URL de la aplicación bajo prueba   | `https://demowebshop.tricentis.com` |
| `MELI_URL` | URL base de la API de Mercado Libre | `https://www.mercadolibre.com.ar`   |

## Ejecución de los tests

Correr todos los tests en ambos navegadores:

```bash
npx playwright test
```

Correr en un solo navegador:

```bash
npx playwright test --project=chromium
```

```bash
npx playwright test --project=firefox
```

Correr solo los tests de UI o solo los de API:

```bash
npx playwright test tests/ui
```

```bash
npx playwright test tests/api --project=chromium
```

Correr un solo test por su ID:

```bash
npx playwright test -g "TC-Login-01"
```

Correr con el navegador visible:

```bash
npx playwright test --headed
```

## Reporte de resultados

Después de una ejecución, abrir el reporte HTML:

```bash
npx playwright show-report
```

Cuando un test falla, Playwright toma una captura de pantalla de la página completa automáticamente y la adjunta a ese test en el reporte (`screenshot: 'only-on-failure'` en `playwright.config.ts`).

## Casos automatizados

| ID          | Área     | Descripción                                               | Resultado esperado |
| ----------- | -------- | --------------------------------------------------------- | ------------------ |
| TC-Reg-01   | Registro | Registrar un usuario nuevo de forma exitosa               | Pasa               |
| TC-Reg-03   | Registro | Registrarse con un email ya registrado muestra un error   | Pasa               |
| TC-Login-01 | Login    | Login exitoso                                             | Pasa               |
| TC-Login-03 | Login    | Login con contraseña incorrecta muestra un error          | Pasa               |
| TC-Cart-01  | Carrito  | Agregar un producto al carrito                            | Pasa               |
| TC-Cart-03  | Carrito  | Ir al detalle del producto desde el carrito               | Pasa               |
| TC-Cart-13  | Carrito  | **Test que falla a propósito**                            | **Falla**          |
| TC-API-01   | API      | `GET /menu/departments` devuelve la lista de departamentos | Pasa               |

### Test que falla a propósito

`TC-Cart-13` agrega el mismo producto dos veces y espera que el contador del carrito muestre `(4)` en vez de `(2)`. Falla de forma intencional para mostrar la captura de pantalla en el reporte HTML. Por eso una ejecución completa termina con tests fallidos: es el comportamiento esperado.

Resultado del fallo:

```
Error: expect(locator).toHaveText(expected) failed
Expected: "(4)"
Received: "(2)"
```

**Evidencia:** las capturas que Playwright tomó automáticamente al fallar están copiadas en [`docs/evidencia`](docs/evidencia). En el header se ve que el carrito muestra `Shopping cart(2)`.

| Navegador | Captura |
| --------- | ------- |
| Chromium  | [tc-cart-13-falla-chromium.png](docs/evidencia/tc-cart-13-falla-chromium.png) |
| Firefox   | [tc-cart-13-falla-firefox.png](docs/evidencia/tc-cart-13-falla-firefox.png) |

![Captura del fallo de TC-Cart-13 en Chromium](docs/evidencia/tc-cart-13-falla-chromium.png)

## Notas

- **Datos de prueba:** cada test de UI que necesita un usuario registra uno nuevo con un email único (`utils/test-data.ts`). Así los tests no dependen de cuentas existentes y pueden correr en paralelo.
- **API de Mercado Libre:** `/menu/departments` no es una API pública documentada. Los requests sin headers de navegador (por ejemplo, cURL o Postman sin headers) reciben una página HTML con código `403`. Playwright recibe `200` porque el proyecto usa el perfil de dispositivo Desktop Chrome/Firefox, que envía el User-Agent de un navegador. Más detalles en [`docs/06-caso-api.md`](docs/06-caso-api.md).
- **Código:** el código, los comentarios y los mensajes de commit están en inglés; la documentación está en español.
