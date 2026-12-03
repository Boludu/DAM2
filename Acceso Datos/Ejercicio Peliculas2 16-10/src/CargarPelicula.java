package src;
import java.util.ArrayList;
import java.util.List;
import org.jdom2.Document;
import org.jdom2.Element;
import org.jdom2.input.SAXBuilder;

public class CargarPelicula {
    public static List<Pelicula> cargarPelicula() {
        List<Pelicula> peliculasCargadas = new ArrayList<>();

        try {
            SAXBuilder builder = new SAXBuilder();
            Document document = builder.build("datos/peliculas.xml");
            Element rootNode = document.getRootElement();

            for (Element pelicula : rootNode.getChildren("pelicula")) {
                int id = Integer.parseInt(pelicula.getChildText("numero"));
                String titulo = pelicula.getChildText("titulo");
                String director = pelicula.getChildText("director");
                int año = Integer.parseInt(pelicula.getChildText("anio"));
                String genero = pelicula.getChildText("genero");

                peliculasCargadas.add(
                    new Pelicula(id, titulo, director, año, genero)
                );
            }
        } catch (Exception e) {
            throw new IllegalStateException("No se pudieron cargar las películas", e);
        }

        return peliculasCargadas;
    }
}