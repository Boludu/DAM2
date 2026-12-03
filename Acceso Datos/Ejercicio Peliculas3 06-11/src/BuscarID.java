import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;
import java.io.IOException;
import java.util.List;

public class BuscarID {

    public void buscarPeliculaPorID(int id) throws IOException {
        File archivoJson = new File("datos", "peliculas.json");
        Peliculas catalogo = new ObjectMapper().readValue(archivoJson, Peliculas.class);
        List<Pelicula> peliculas = catalogo.getPelicula();

        for (Pelicula pelicula : peliculas) {
            if (pelicula.getId() == id) {
                System.out.println("Película encontrada:");
                System.out.println("ID: " + pelicula.getId());
                System.out.println("Título: " + pelicula.getTitulo());
                System.out.println("Director: " + pelicula.getDirector());
                System.out.println("Año: " + pelicula.getAnio());
                System.out.println("Género: " + pelicula.getGenero());
                return;
            }
        }

        System.out.println("Película con ID " + id + " no encontrada.");
    }
}
