package src;
import org.jdom2.Document;
import org.jdom2.Element;
import org.jdom2.input.SAXBuilder;
import org.jdom2.output.Format;
import org.jdom2.output.XMLOutputter;
import java.io.File;
import java.io.FileOutputStream;
import java.util.List;
import java.util.Scanner;

public class EliminarPelicula {

    public static void eliminarPeliculaPorId(Scanner scanner) {
        System.out.println("Introduce el ID de la película que deseas eliminar:");
        int id = scanner.nextInt();
        scanner.nextLine(); // Limpiar el buffer

        List<Pelicula> peliculas = CargarPelicula.cargarPelicula();
        Pelicula peliculaAEliminar = peliculas.stream()
                .filter(p -> p.getId() == id)
                .findFirst()
                .orElse(null);

        if (peliculaAEliminar == null) {
            System.out.println("No se encontró ninguna película con el ID proporcionado.");
            return;
        }

        try {
            SAXBuilder builder = new SAXBuilder();
            Document document = builder.build(new File("datos/peliculas.xml"));
            Element rootNode = document.getRootElement();

            for (Element pelicula : rootNode.getChildren("pelicula")) {
                if (Integer.parseInt(pelicula.getChildText("numero")) == id) {
                    rootNode.removeContent(pelicula);
                    break;
                }
            }

            XMLOutputter outputter = new XMLOutputter(Format.getPrettyFormat());
            try (FileOutputStream output = new FileOutputStream("datos/peliculas.xml")) {
                outputter.output(document, output);
            }
            System.out.println("Película eliminada correctamente.");
        } catch (Exception e) {
            System.out.println("Error al eliminar la película: " + e.getMessage());
        }
    }

}
