# Punto 3: Estrategia de Suites (Smoke y Regresión)

## Definiciones

- **Smoke:** suite corta que valida que las funcionalidades críticas de la aplicación funcionan. Incluye solo los caminos felices de los flujos core, es decir, aquello que si falla bloquea al usuario o hace perder dinero al negocio. Se ejecuta en cada deploy o build nuevo, y si falla no tiene sentido continuar con el resto de las pruebas.
- **Regresión:** suite completa que valida que lo que ya funcionaba no se rompió después de un cambio. Incluye todos los casos de Smoke, más los casos negativos, las validaciones de campos y las funcionalidades secundarias. Se ejecuta antes de un release o después de cambios importantes en la aplicación.

## Suite de Smoke

| ID          | Caso                                             | Estado         | Justificación                                                                                                                                             |
| ----------- | ------------------------------------------------ | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TC-Reg-01   | Crear un nuevo registro                          | No documentado | Sin registro no hay usuarios nuevos y, sin usuarios, no hay login ni compra.                                                                              |
| TC-Login-01 | Login exitoso                                    | Documentado    | Evalúa una funcionalidad básica del core de la aplicación: si el usuario no inicia sesión, no podrá completar la compra.                                  |
| TC-Login-02 | Logout exitoso                                   | Documentado    | Cerrar sesión forma parte de la funcionalidad central del flujo de login.                                                                                 |
| TC-Cart-01  | Agregar un producto al carrito                   | Documentado    | Como mínimo, el usuario debe poder agregar un producto al carrito de compras.                                                                             |
| TC-Cart-02  | Modificar la cantidad de productos en el carrito | Documentado    | El usuario debe poder modificar la cantidad de un mismo producto y el precio a pagar se debe recalcular, para que el usuario no pague de más ni de menos. |
| TC-Cart-04  | Completar una compra de forma exitosa            | No documentado | Es vital para el negocio que el usuario pueda realizar compras.                                                                                           |
| TC-Cart-05  | Confirmar los datos finales de la compra         | No documentado | Los datos finales de la compra deben coincidir con lo que el usuario ingresó. Una falla podría significar un error en el producto comprado o en el envío. |

## Suite de Regresión

| ID          | Caso                                         | Estado         | Justificación                                                                                                                                                                |
| ----------- | -------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| —           | Todos los casos de la suite de Smoke         | —              | La Regresión incluye al Smoke.                                                                                                                                               |
| TC-Reg-02   | Validación de campos del registro            | No documentado | Conjunto de casos que valida cada campo del registro, incluido el largo mínimo de la contraseña (valores límite).                                                            |
| TC-Reg-03   | Registro con un email ya registrado          | No documentado | Valida que no se puedan crear usuarios duplicados.                                                                                                                           |
| TC-Login-03 | Login fallido con contraseña incorrecta      | Documentado    | Por seguridad, es necesario validar que no se pueda iniciar sesión con una contraseña incorrecta. Se toma como solo Regresión porque no bloquea ni limita el flujo de login. |
| TC-Login-04 | Validación de campos del login               | No documentado | Conjunto de casos que prueba de forma individual cada validación de los campos del login, para confirmar que la pantalla valide toda la información que se ingresa.          |
| TC-Login-05 | Validación del flujo “Forgot password?”      | No documentado | Es un flujo alternativo que le ofrece al usuario un recurso para iniciar sesión si olvida sus credenciales, por lo que es necesario probarlo a fondo.                        |
| TC-Login-06 | Validar el funcionamiento de “Remember me”   | No documentado | Es otra de las funciones del login y, en una instancia de regresión, es necesario probarla a fondo.                                                                          |
| TC-Cart-03  | Ir al detalle del producto desde el carrito  | Documentado    | Si el link falla, el usuario igual puede comprar, pero se rompe la navegación.                                                                                               |
| TC-Cart-06  | Eliminar un producto del carrito             | No documentado | Forma parte de la gestión del carrito, pero no impide completar una compra.                                                                                                  |
| TC-Cart-07  | Comprar sin aceptar los términos de servicio | No documentado | Es una validación requerida para poder continuar con la compra. Al ser un caso negativo, queda en Regresión.                                                                 |
| TC-Cart-08  | Comprar con un código de descuento           | No documentado | Forma parte de la funcionalidad principal, pero no limita la, el usuario podra comprar sin codigo de descuento.                                                              |
| TC-Cart-09  | Validar la estimación de envío               | No documentado | Forma parte de la funcionalidad principal, pero no limita la compra.                                                                                                         |
| TC-Cart-10  | Validar el cálculo de impuestos              | No documentado | Este cálculo forma parte de lo que va a pagar el cliente, así que debe ser evaluado con detenimiento.                                                                        |
| TC-Cart-11  | Validar el cálculo del total a pagar         | No documentado | Evalúa el costo total a pagar por el cliente.                                                                                                                                |
| TC-Cart-12  | Comprar con “In-Store Pickup”                | No documentado | Es una variante del flujo de compra, pero no interrumpe el flujo de la compra convencional con envío.                                                                        |

## Fuera de estas suites

La prueba de API no forma parte de estas suites porque valida un servicio externo que no interviene en el objeto de prueba. Se documenta en su propio apartado.
