package src;
import java.util.Scanner;

public class MenuPelis {
    public static void Menu() {
        Scanner scanner = new Scanner(System.in);
        int opcion;

        do {
            System.out.println("CATÁLOGO DE PELÍCULAS");
            System.out.println("1. Mostrar todas las películas");
            System.out.println("2. Buscar una película por ID");
            System.out.println("3. Añadir una película");
            System.out.println("4. Modificar una película por ID");
            System.out.println("5. Eliminar una película por ID");
            System.out.println("0. Salir");
            System.out.print("Selecciona una opción: ");

            opcion = scanner.nextInt();
            scanner.nextLine();

            switch (opcion) {
                case 1:
                    mostrarPeliculas.mostrarPeliculas();
                    break;
                case 2:
                    BuscadorPeliculasID.buscarPeliculaPorId(scanner);
                    break;
                case 3:
                    AñadirPelicula.añadirPelicula(scanner);
                    break;
                case 4:
                    ModificarPelicula.modificarPeliculaPorId(scanner);
                    break;
                case 5:
                    EliminarPelicula.eliminarPeliculaPorId(scanner);
                    break;
                case 0:
                    System.out.println("Saliendo del programa...");
                    break;
                default:
                    System.out.println("Opción no válida. Intente de nuevo.");
            }

            System.out.println();
        } while (opcion != 0);
    }
}
