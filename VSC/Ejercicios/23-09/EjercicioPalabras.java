import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class EjercicioPalabras {
    public static void main(String[] args) throws IOException {
        Path nota = Path.of("spanish.lst");
        int totalPalabras = 0;

        try (BufferedReader lector = Files.newBufferedReader(nota)) {
            String linea;

            while ((linea = lector.readLine()) != null) {
                String texto = linea.trim();
                int palabrasDeLaLinea = texto.isEmpty() ? 0 : texto.split("\\s+").length;
                totalPalabras += palabrasDeLaLinea;
            }
        }

        System.out.println("Número total de palabras: " + totalPalabras);
        
    }
    
}
