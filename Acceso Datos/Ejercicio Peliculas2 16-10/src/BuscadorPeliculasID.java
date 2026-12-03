package src;

import java.util.Scanner;

public class BuscadorPeliculasID {
    public static Pelicula buscarPeliculaPorId(Scanner scanner) {
        System.out.print("Introduce el ID de la película: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        for (Pelicula pelicula : CargarPelicula.cargarPelicula()) {
            if (pelicula.getId() == id) {
                System.out.println("Película encontrada:");
                System.out.println("ID: " + pelicula.getId());
                System.out.println("Título: " + pelicula.getTitulo());
                System.out.println("Director: " + pelicula.getDirector());
                System.out.println("Año: " + pelicula.getAño());
                System.out.println("Género: " + pelicula.getGenero());
                return pelicula;
            }
        }
        System.out.println("No se encontró ninguna película con ese ID.");
        return null;
    }
}
