Práctica 2: almacén limitado (productores y consumidores)

## Enunciado

Se simula un _almacén limitado_ de caracteres con capacidad para 5 elementos. Los productores generan caracteres y los dejan en el almacén; los consumidores los retiran y los muestran.

Reglas:

- Un productor no puede poner un carácter si el almacén está lleno: debe esperar.
- Un consumidor no puede sacar un carácter si el almacén está vacío: debe esperar.
- Ningún carácter se pierde ni se consume dos veces.
- Al final se muestra cuántos caracteres produjo y cuántos consumió cada hilo.

## Dado por el profesor

- Main.java: crea el almacén, 2 productores y 2 consumidores (10 caracteres cada uno), espera con join() y muestra los totales.
- Almacen.java: interfaz con poner(char) y sacar().
- Visor.java: muestra mensajes por pantalla.

## Hay que implementar

1. AlmacenLimitado.java: implementa Almacen. Constructor AlmacenLimitado(int capacidad).
2. Productor.java: extiende Thread. Constructor Productor(String nombre, Almacen almacen, int cantidad), más getTotal().
3. Consumidor.java: extiende Thread. Constructor Consumidor(String nombre, Almacen almacen, int cantidad), más getTotal().
4. Una clase de apoyo a elección (por ejemplo, para generar letras aleatorias).

## Conceptos a practicar

- wait() y notifyAll() dentro de un while.
- synchronized en métodos o bloques, y qué cerrojo se usa.
- Por qué notify() puede no bastar con varios productores y consumidores.
- Qué pasa si el total producido no coincide con el consumido (bloqueo).
