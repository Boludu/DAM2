import com.fasterxml.jackson.core.exc.StreamReadException;
import com.fasterxml.jackson.databind.DatabindException;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;
import java.io.IOException;
import java.util.Map;

public class MostrarPelis {

    static File jsonFile = new File("datos/peliculas.json");

    public void mostrarPeliculas() throws StreamReadException, DatabindException, IOException {
        ObjectMapper objectMapper = new ObjectMapper();

        Class<Map> tipoDestino = Map.class;

        Map<String, Object> peliculasMap = objectMapper.readValue(jsonFile, tipoDestino);

        System.out.println(peliculasMap);
        
    }
}
