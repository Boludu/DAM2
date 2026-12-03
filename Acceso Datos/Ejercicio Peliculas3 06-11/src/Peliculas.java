import java.util.List;

public class Peliculas {

    private List<Pelicula> pelicula;

    public Peliculas() {
    }

    public Peliculas(List<Pelicula> pelicula) {
        this.pelicula = pelicula;
    }

    public List<Pelicula> getPelicula() {
        return pelicula;
    }

    public void setPelicula(List<Pelicula> pelicula) {
        this.pelicula = pelicula;
    }
}