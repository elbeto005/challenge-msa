# Punto 5: Pruebas de API

1. **Identificación del API:** qué endpoints existen y cuáles se van a probar, fuente suele ser la documentación esta suele estar en Swagger o cualquier otro recurso que use el proyecto

2. **Análisis de contrato:** se revisa para cada endpoint, método, parámetros, headers, autenticación, formato de body y respuestas posibles.
   - _Ejemplo:_ no requiere autenticación y retorna un JSON.

3. **Diseño de caso de prueba:** se define qué validar, el código de estado, la estructura y el contenido de la respuesta, el tiempo de respuesta, y los casos negativos (parámetros inválidos o faltantes, falta de autenticación, recursos inexistentes).

4. **Preparación del ambiente y datos:** qué herramienta se usará (Postman, Playwright), variables de entorno (URL base, tokens) y los datos de prueba.
   - _Ejemplo:_ una colección de Postman con una URL base en una variable.

5. **Ejecución:** se envían los requests y se comparan los resultados obtenidos con los esperados, preferiblemente primero de forma manual y luego automatizada.
   - _Ejemplo:_ primero manual con Postman y luego con el request de Playwright.
