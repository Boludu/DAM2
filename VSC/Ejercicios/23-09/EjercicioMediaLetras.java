import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

public class EjercicioMediaLetras {
    public static void main(String[] args) {
        Path nota = Path.of("spanish.lst");
        Map <Character, Integer> contadorLetras = new HashMap<>();
        int totalPalabras = 0;

        try (BufferedReader lector = Files.newBufferedReader(nota)) {
            String linea;

            while ((linea = lector.readLine()) != null) {
                String texto = linea.trim();
                if (!texto.isEmpty()) {
                    totalPalabras++;
                    for (char c : texto.toCharArray()) {
                        contadorLetras.put(c, contadorLetras.getOrDefault(c, 0) + 1);
                    }
                }
            }
            for (Map.Entry<Character, Integer> entry : contadorLetras.entrySet()) {
                char letra = entry.getKey();
                int cantidad = entry.getValue();
                double media = (double) cantidad / totalPalabras;
                System.out.printf("Letra: %c, Media: %.3f%n", letra, media);
            }
        }
        catch (IOException e) {
            System.out.println("Error al leer el archivo: " + e.getMessage());
        }
    }
}
