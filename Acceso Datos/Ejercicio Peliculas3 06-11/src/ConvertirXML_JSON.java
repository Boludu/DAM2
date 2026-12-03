import org.jdom2.Document;
import org.jdom2.Element;
import org.jdom2.input.SAXBuilder;

import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

public class ConvertirXML_JSON {
    public ConvertirXML_JSON() {
        try {

            File directorioDatos = new File("datos");
            File archivoXml = new File(directorioDatos, "peliculas.xml");
            File archivoJson = new File(directorioDatos, "peliculas.json");

            // Leer XML con JDOM2
            SAXBuilder saxBuilder = new SAXBuilder();

            Document document = saxBuilder.build(archivoXml);

            Element raiz = document.getRootElement();

            List<Pelicula> lista = new ArrayList<>();

            // Recorrer las películas
            for (Element elemento : raiz.getChildren("pelicula")) {

                int numero = Integer.parseInt(elemento.getChildText("numero"));
                String titulo = elemento.getChildText("titulo");
                String director = elemento.getChildText("director");
                int anio = Integer.parseInt(elemento.getChildText("anio"));
                String genero = elemento.getChildText("genero");

                Pelicula pelicula = new Pelicula(
                    numero, titulo, director, anio, genero
                );

                lista.add(pelicula);
            }

            // Crear objeto Peliculas
            Peliculas peliculas = new Peliculas(lista);

            // Serializar a JSON
            ObjectMapper mapper = new ObjectMapper();

            mapper.writerWithDefaultPrettyPrinter()
                  .writeValue(archivoJson, peliculas);

            System.out.println("Migración realizada correctamente: "
                    + archivoJson.getAbsolutePath());

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void ConvertirXML_JSON() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'ConvertirXML_JSON'");
    }
    
}
