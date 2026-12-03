import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

public class EjercicioPrimerLetra {
    public static void main(String[] args) {
        Map<Character, Integer> contadorPalabras = new HashMap<>();
        Path nota = Path.of("spanish.lst");

        try (BufferedReader lector = Files.newBufferedReader(nota)) {
            String linea;

            while ((linea = lector.readLine()) != null) {
                String texto = linea.trim();
                if (!texto.isEmpty()) {
                    char primeraLetra = texto.charAt(0);
                    contadorPalabras.put(primeraLetra, contadorPalabras.getOrDefault(primeraLetra, 0) + 1);
                }
            }
            System.out.println("Contador de palabras por primera letra: ");
            for (Map.Entry<Character, Integer> entry : contadorPalabras.entrySet()) {
                System.out.println(entry.getKey() + ": " + entry.getValue());
            }
        }
        catch (Exception e) {
            System.out.println("Error al leer el archivo: " + e.getMessage());
        }
    }
}
