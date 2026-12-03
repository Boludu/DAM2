package src;
import java.io.File;
import java.io.FileOutputStream;
import java.util.List;
import java.util.Scanner;

import org.jdom2.Document;
import org.jdom2.Element;
import org.jdom2.input.SAXBuilder;
import org.jdom2.output.Format;
import org.jdom2.output.XMLOutputter;

public class AñadirPelicula {
    private static final String RUTA_PELICULAS = "datos/peliculas.xml";

    public static void añadirPelicula() {
        añadirPelicula(new Scanner(System.in));
    }

    public static void añadirPelicula(Scanner scanner) {
        List<Pelicula> peliculas = CargarPelicula.cargarPelicula();
        int id = peliculas.stream()
                .mapToInt(Pelicula::getId)
                .max()
                .orElse(0) + 1;

        System.out.println("Introduce el título:");
        String titulo = leerTexto(scanner);
        System.out.println("Introduce el director:");
        String director = leerTexto(scanner);
        System.out.println("Introduce el año:");
        int año = leerAño(scanner);
        System.out.println("Introduce el género:");
        String genero = leerTexto(scanner);

        try {
            SAXBuilder builder = new SAXBuilder();
            Document document = builder.build(new File(RUTA_PELICULAS));
            Element pelicula = new Element("pelicula");
            pelicula.addContent(new Element("numero").setText(String.valueOf(id)));
            pelicula.addContent(new Element("titulo").setText(titulo));
            pelicula.addContent(new Element("director").setText(director));
            pelicula.addContent(new Element("anio").setText(String.valueOf(año)));
            pelicula.addContent(new Element("genero").setText(genero));
            document.getRootElement().addContent(pelicula);

            XMLOutputter outputter = new XMLOutputter(Format.getPrettyFormat());
            try (FileOutputStream output = new FileOutputStream(RUTA_PELICULAS)) {
                outputter.output(document, output);
            }
            System.out.println("Película añadida correctamente con ID " + id + ".");
        } catch (Exception e) {
            throw new IllegalStateException("No se pudo añadir la película", e);
        }
    }

    private static String leerTexto(Scanner scanner) {
        String texto = scanner.nextLine().trim();
        while (texto.isEmpty()) {
            System.out.println("El valor no puede estar vacío. Inténtalo de nuevo:");
            texto = scanner.nextLine().trim();
        }
        return texto;
    }

    private static int leerAño(Scanner scanner) {
        while (true) {
            String entrada = scanner.nextLine().trim();
            int año;
            try {
                año = Integer.parseInt(entrada);
            } catch (NumberFormatException e) {
                System.out.println("Introduce un año válido:");
                continue;
            }
            if (año > 0) {
                return año;
            }
            System.out.println("Introduce un año válido:");
        }
    }
}
