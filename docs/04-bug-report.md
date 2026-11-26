# Punto 4: Bug report

## Cart - Detalle del carrito - El campo "Qty." Admite numeros negativos

**Descripcion:** cuando un usuario que tiene al menos un producto agregado al carrito ingresa un numero negativo en el campo "Qty." y presiona "Update shopping cart", el producto se borra del listado del cart. Tambien pasa al ingresar "0" (cero), pero esto podria ser un comportamiento esperado. Al tratarse de cantidades que se usaran para el calculo del total a pagar de un producto el campo "Qty." solo debe aceptar números enteros positivos incluido el "0".

**Ambiente:** Chrome 158.0.8127.89, Firefox 160, OS: macOS 26.7.1.

**Pasos para reproducir:**

1. ingrese en https://demowebshop.tricentis.com/
2. en la pantalla busque el producto "14.1-inch Laptop" y presione "Add to cart" en la card del producto
3. haga click en "Shopping cart(1)"
4. en el campo "Qty." ingrese "-1"
5. presione "Update shopping cart"
6. visualice el listado de productos

**Resultado actual:** el campo "Qty." admite numeros negativos y el producto se borra del carrito

**Resultado esperado:** el campo "Qty." valida que solo se pueda ingresar numeros enteros positivos incluido el "0" (cero), al ingresar un dato invalido muestra un mensaje de error

**Severidad:** Baja

**Prioridad:** Media

> **Nota:** las caputuras de pantalla con la evidencia se pueen ver en la carpeta docs con los nombres: `estado-inicial.png`, `estado-final.png` y `payload.png`

![estado-inicial.png](estado-inicial.png)

![estado-final.png](estado-final.png)

![payload.png](payload.png)
