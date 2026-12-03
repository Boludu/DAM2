import java.io.IOException;
import java.util.Scanner;

public class Menu {
    private final Scanner scanner = new Scanner(System.in);

    public void mostrarMenu() {
        while (true) {
            System.out.println("========== CATÁLOGO DE PELÍCULAS ==========");
            System.out.println("1. Convertir XML a JSON");
            System.out.println("2. Mostrar todas las películas");
            System.out.println("3. Buscar una película por ID");
            System.out.println("4. Añadir una película");
            System.out.println("5. Modificar una película por ID");
            System.out.println("6. Eliminar una película por ID");
            System.out.println("0. Salir");
            System.out.println("==========================================");

            int opcion = leerEntero("Seleccione una opción: ");
            switch (opcion) {
                case 1:
                    new ConvertirXML_JSON();
                    break;
                case 2:
                    try {
                        new MostrarPelis().mostrarPeliculas();
                    } catch (IOException e) {
                        System.err.println("No se pudieron leer las películas: " + e.getMessage());
                    }
                    break;
                case 3:
                    int id = leerEntero("Ingrese el ID de la película a buscar: ");
                    try {
                        new BuscarID().buscarPeliculaPorID(id);
                    } catch (IOException e) {
                        System.err.println("No se pudo leer datos/peliculas.json: " + e.getMessage());
                    }
                    break;
                case 4:
                    try {
                        new AñadirPelis().añadirPelicula(scanner);
                    } catch (IOException e) {
                        System.err.println("No se pudo añadir la película: " + e.getMessage());
                    }
                    break;
                case 5:

                    break;
                case 6:
        
                    break;
                case 0:
                    System.out.println("Saliendo del programa...");
                    return;
                default:
                    System.out.println("Opción no válida.");
            }
        }
    }

    private int leerEntero(String mensaje) {
        while (true) {
            System.out.print(mensaje);
            String valor = scanner.nextLine().trim();
            try {
                return Integer.parseInt(valor);
            } catch (NumberFormatException e) {
                System.out.println("Introduce un número entero válido.");
            }
        }
    }
}
