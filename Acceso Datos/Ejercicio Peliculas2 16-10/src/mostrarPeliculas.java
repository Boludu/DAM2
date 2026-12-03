package src;

public class mostrarPeliculas {
    public static void mostrarPeliculas() {

        for (Pelicula pelicula : CargarPelicula.cargarPelicula()) {
                System.out.println("ID: " + pelicula.getId());
                System.out.println("Título: " + pelicula.getTitulo());
                System.out.println("Director: " + pelicula.getDirector());
                System.out.println("Año: " + pelicula.getAño());
                System.out.println("Género: " + pelicula.getGenero());
                System.out.println("------------------------");
        }
    }
}
