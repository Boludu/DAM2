package src;
public class Pelicula {
    private int id;
    private String titulo;
    private String director;
    private int año;
    private String genero;

    public Pelicula(int id, String titulo, String director, int año, String genero) {
        this.id = id;
        this.titulo = titulo;
        this.director = director;
        this.año = año;
        this.genero = genero;
    }

    public int getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDirector() {
        return director;
    }

    public int getAño() {
        return año;
    }

    public String getGenero() {
        return genero;
    }
}
