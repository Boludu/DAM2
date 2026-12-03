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


public class ModificarPelicula {
    private static final String RUTA_PELICULAS = "datos/peliculas.xml";

    public static void modificarPeliculaPorId(Scanner scanner) {
        System.out.println("Introduce el ID de la película que deseas modificar:");
        int id = scanner.nextInt();
        scanner.nextLine(); // Limpiar el buffer

        List<Pelicula> peliculas = CargarPelicula.cargarPelicula();
        Pelicula peliculaAModificar = peliculas.stream()
                .filter(p -> p.getId() == id)
                .findFirst()
                .orElse(null);

        if (peliculaAModificar == null) {
            System.out.println("No se encontró ninguna película con el ID proporcionado.");
            return;
        }

        System.out.println("Introduce el nuevo título (actual: " + peliculaAModificar.getTitulo() + "):");
        String nuevoTitulo = leerTexto(scanner);
        System.out.println("Introduce el nuevo director (actual: " + peliculaAModificar.getDirector() + "):");
        String nuevoDirector = leerTexto(scanner);
        System.out.println("Introduce el nuevo año (actual: " + peliculaAModificar.getAño() + "):");
        int nuevoAño = leerAño(scanner);
        System.out.println("Introduce el nuevo género (actual: " + peliculaAModificar.getGenero() + "):");
        String nuevoGenero = leerTexto(scanner);

        try {
            SAXBuilder builder = new SAXBuilder();
            Document document = builder.build(new File(RUTA_PELICULAS));
            Element rootNode = document.getRootElement();

            for (Element pelicula : rootNode.getChildren("pelicula")) {
                if (Integer.parseInt(pelicula.getChildText("numero")) == id) {
                    pelicula.getChild("titulo").setText(nuevoTitulo);
                    pelicula.getChild("director").setText(nuevoDirector);
                    pelicula.getChild("anio").setText(String.valueOf(nuevoAño));
                    pelicula.getChild("genero").setText(nuevoGenero);
                    break;
                }
            }

            XMLOutputter outputter = new XMLOutputter(Format.getPrettyFormat());
            try (FileOutputStream output = new FileOutputStream(RUTA_PELICULAS)) {
                outputter.output(document, output);
            }
            System.out.println("Película modificada correctamente.");
        } catch (Exception e) {
            throw new IllegalStateException("No se pudo modificar la película", e);
        }
    }

    private static String leerTexto(Scanner scanner) {
    String texto = scanner.nextLine().trim();
    while (texto.isEmpty()) {
        System.out.println("El campo no puede estar vacío. Inténtalo de nuevo:");
        texto = scanner.nextLine().trim();
    }
    return texto;
}

    private static int leerAño(Scanner scanner) {
        while (true) {
            try {
                int año = Integer.parseInt(scanner.nextLine().trim());
                if (año >= 1888 && año <= 2100) {
                    return año;
                }
                System.out.println("Introduce un año válido (1888-2100):");
            } catch (NumberFormatException e) {
                System.out.println("Debes introducir un número. Inténtalo de nuevo:");
            }
        }
    }
}