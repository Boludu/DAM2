import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.List;
import java.io.IOException;
import java.util.Scanner;


public class AñadirPelis {
    public void añadirPelicula(Scanner scanner) throws IOException {

        ObjectMapper objectMapper = new ObjectMapper();

        // Leer el archivo JSON existente y mapearlo a una lista de películas
        File archivoJson = new File("datos/peliculas.json");
        TypeReference<List<Pelicula>> typeRef = new TypeReference<List<Pelicula>>() {};
        List<Pelicula> peliculas = (List<Pelicula>) objectMapper.readValue(archivoJson, typeRef);

        // Solicitar al usuario los datos de la nueva película
        System.out.print("Ingrese el ID de la película: ");
        int id = scanner.nextInt();
        scanner.nextLine(); // Consumir el salto de línea

        for (Pelicula pelicula : peliculas) {
            if (pelicula.getId() == id) {
                System.out.println("Añada el titulo de la película: ");
                String titulo = scanner.nextLine();
                pelicula.setTitulo(titulo);
                System.out.println("Añada el director de la película: ");
                String director = scanner.nextLine();
                pelicula.setDirector(director);
                System.out.println("Añada el año de la película: ");
                int anio = scanner.nextInt();
                pelicula.setAnio(anio);
                System.out.println("Añada el género de la película: ");
                String genero = scanner.nextLine();
                pelicula.setGenero(genero);
                return;
            }
        }
    }
}
