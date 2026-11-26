# Punto 2: Casos de Prueba

**Valores posibles de Estado:** Aprobado / Fallido / Bloqueado / No ejecutado
**Valores posibles de Automatizado:** No / Planificado / Sí

---

# Login

## TC-Login-01: Login exitoso

| Campo           | Detalle                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ID              | TC-Login-01                                                                                                                                                        |
| Flujo           | Login                                                                                                                                                              |
| Objetivo        | Validar que el usuario puede hacer un login exitoso                                                                                                                |
| Tipo            | Positivo                                                                                                                                                           |
| Prioridad       | Crítica                                                                                                                                                            |
| Suite           | Smoke / Regresión                                                                                                                                                  |
| Automatizado    | Planificado                                                                                                                                                        |
| Precondiciones  | Tener acceso al sitio de pruebas, el usuario `roberta_001@yopmail.com` está registrado, el usuario no tiene sesión iniciada, el usuario está en la pantalla /login |
| Datos de prueba | Email: `roberta_001@yopmail.com` / Password: `Test111.`                                                                                                            |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/login                                           |

### Pasos

```gherkin
Given el usuario está en la pantalla /login
When ingresa el email registrado en el campo "Email"
And ingresa la contraseña correcta en el campo "Password"
And presiona el botón "Log in"
Then es redirigido al home
And se muestra su email y el link "Log out" en el header
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                        |
| -------------- | ------------------------------------------------------------------------------ |
| Resultado real | El usuario es redirigido al home y se muestra su email junto al link "Log out" |
| Estado         | Aprobado                                                                       |
| Fecha          | 25/11/2026                                                                     |
| Evidencia      | N/A                                                                            |
| Bug asociado   | N/A                                                                            |

## TC-Login-02: Logout exitoso

| Campo           | Detalle                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| ID              | TC-Login-02                                                                                                              |
| Flujo           | Login                                                                                                                    |
| Objetivo        | Validar que el usuario puede hacer un logout exitoso                                                                     |
| Tipo            | Positivo                                                                                                                 |
| Prioridad       | Crítica                                                                                                                  |
| Suite           | Smoke / Regresión                                                                                                        |
| Automatizado    | Planificado                                                                                                              |
| Precondiciones  | Tener acceso al sitio de pruebas, el usuario `roberta_001@yopmail.com` está registrado, el usuario tiene sesión iniciada |
| Datos de prueba | Email: `roberta_001@yopmail.com` / Password: `Test111.`                                                                  |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/      |

### Escenario

```gherkin
Given el usuario tiene sesión iniciada y está en el home
And se muestra su email y el link "Log out" en el header
When presiona el link "Log out"
Then es redirigido al home
And su email ya no se muestra en el header y en su lugar se muestra el link "Register"
And el link "Log out" cambia a "Log in"
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Resultado real | El usuario es redirigido al home, su email ya no se muestra en el header y en su lugar se muestran los links "Register" y "Log in" |
| Estado         | Aprobado                                                                                                                           |
| Fecha          | 25/11/2026                                                                                                                         |
| Evidencia      | N/A                                                                                                                                |
| Bug asociado   | N/A                                                                                                                                |

---

## TC-Login-03: Login fallido con contraseña incorrecta

| Campo           | Detalle                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ID              | TC-Login-03                                                                                                                                                        |
| Flujo           | Login                                                                                                                                                              |
| Objetivo        | Validar que el usuario no pueda hacer login con una contraseña incorrecta                                                                                          |
| Tipo            | Negativo                                                                                                                                                           |
| Prioridad       | Alta                                                                                                                                                               |
| Suite           | Regresión                                                                                                                                                          |
| Automatizado    | Planificado                                                                                                                                                        |
| Precondiciones  | Tener acceso al sitio de pruebas, el usuario `roberta_001@yopmail.com` está registrado, el usuario no tiene sesión iniciada, el usuario está en la pantalla /login |
| Datos de prueba | Email: `roberta_001@yopmail.com` / Password: `password`                                                                                                            |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/login                                           |

### Escenario

```gherkin
Given el usuario está en la pantalla /login
When ingresa el email registrado en el campo "Email"
And ingresa una contraseña incorrecta en el campo "Password"
And presiona el botón "Log in"
Then se muestra el mensaje "Login was unsuccessful. Please correct the errors and try again. The credentials provided are incorrect"
And el usuario permanece en la pantalla /login
And el usuario no inicia sesión
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Resultado real | Se muestra un mensaje de error que indica que las credenciales son incorrectas, el usuario permanece en la pantalla /login y no inicia sesión |
| Estado         | Aprobado                                                                                                                                      |
| Fecha          | 25/11/2026                                                                                                                                    |
| Evidencia      | N/A                                                                                                                                           |
| Bug asociado   | N/A                                                                                                                                           |

---

# Carrito de compras

## TC-Cart-01: Agregar un producto al carrito

| Campo           | Detalle                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| ID              | TC-Cart-01                                                                                                          |
| Flujo           | Carrito de compras                                                                                                  |
| Objetivo        | Validar que el usuario pueda agregar un producto al carrito                                                         |
| Tipo            | Positivo                                                                                                            |
| Prioridad       | Crítica                                                                                                             |
| Suite           | Smoke / Regresión                                                                                                   |
| Automatizado    | Planificado                                                                                                         |
| Precondiciones  | Tener acceso al sitio de pruebas, el carrito está vacío                                                             |
| Datos de prueba | Producto: `14.1-inch Laptop`                                                                                        |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/ |

### Escenario

```gherkin
Given el usuario está en el home
And visualiza el producto "14.1-inch Laptop"
When presiona el botón "Add to cart" del producto
Then se muestra el mensaje "The product has been added to your shopping cart"
And el link del header cambia de "Shopping cart (0)" a "Shopping cart (1)"
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resultado real | Se muestra un mensaje que indica que se agregó el producto al carrito, el link "Shopping cart" muestra la nueva cantidad de productos (1) y el usuario permanece en el home |
| Estado         | Aprobado                                                                                                                                                                    |
| Fecha          | 25/11/2026                                                                                                                                                                  |
| Evidencia      | N/A                                                                                                                                                                         |
| Bug asociado   | N/A                                                                                                                                                                         |

---

## TC-Cart-02: Modificar la cantidad de productos en el carrito

| Campo           | Detalle                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| ID              | TC-Cart-02                                                                                                          |
| Flujo           | Carrito de compras                                                                                                  |
| Objetivo        | Validar que el usuario pueda modificar la cantidad de un producto en el carrito y que el total se recalcule         |
| Tipo            | Positivo                                                                                                            |
| Prioridad       | Crítica                                                                                                             |
| Suite           | Smoke / Regresión                                                                                                   |
| Automatizado    | Planificado                                                                                                         |
| Precondiciones  | Tener acceso al sitio de pruebas, el carrito está vacío                                                             |
| Datos de prueba | Producto: `14.1-inch Laptop` / Cantidad: de `1` a `2`                                                               |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/ |

### Escenario

```gherkin
Given el usuario está en el home
And agrega el producto "14.1-inch Laptop" al carrito
And el link del header muestra "Shopping cart (1)"
When hace clic en "Shopping cart (1)"
And es redirigido al carrito
And modifica el valor de la columna "Qty." de 1 a 2
And presiona el botón "Update shopping cart"
Then la columna "Qty." muestra 2
And la columna "Total" se actualiza
And el valor de "Total" es igual a "Price" x 2
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------------------------- |
| Resultado real | Al modificar la cantidad del producto de 1 a 2, la columna "Total" se actualiza y su valor es igual al precio x 2 |
| Estado         | Aprobado                                                                                                          |
| Fecha          | 25/11/2026                                                                                                        |
| Evidencia      | N/A                                                                                                               |
| Bug asociado   | N/A                                                                                                               |

---

## TC-Cart-03: Ir al detalle del producto desde el carrito

| Campo           | Detalle                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| ID              | TC-Cart-03                                                                                                          |
| Flujo           | Carrito de compras                                                                                                  |
| Objetivo        | Confirmar que el usuario pueda ir al detalle del producto desde el link del listado de productos del carrito        |
| Tipo            | Positivo                                                                                                            |
| Prioridad       | Baja                                                                                                                |
| Suite           | Regresión                                                                                                           |
| Automatizado    | No                                                                                                                  |
| Precondiciones  | Tener acceso al sitio de pruebas, el carrito tiene el producto `14.1-inch Laptop`                                   |
| Datos de prueba | Producto: `14.1-inch Laptop`                                                                                        |
| Ambiente        | Navegador: Google Chrome, Mozilla Firefox. Sistema operativo: macOS 26.7.1. URL: https://demowebshop.tricentis.com/ |

### Escenario

```gherkin
Given el usuario está en el home
And tiene el producto "14.1-inch Laptop" en el carrito
When hace clic en "Shopping cart (1)"
And es redirigido al carrito
And hace clic en el nombre del producto "14.1-inch Laptop"
Then es redirigido a la página de detalle del producto
And el título de la página coincide con el nombre del producto
```

### Ejecución (se completa al correr el caso)

| Campo          | Detalle                                                                                                                                   |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Resultado real | El usuario es redirigido a la página de detalle del producto desde el listado del carrito y el título coincide con el nombre del producto |
| Estado         | Aprobado                                                                                                                                  |
| Fecha          | 25/11/2026                                                                                                                                |
| Evidencia      | N/A                                                                                                                                       |
| Bug asociado   | N/A                                                                                                                                       |
