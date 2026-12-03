import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

public class EjercicioMediaPalabra {
    public static void main(String[] args) {
        Path nota = Path.of("spanish.lst");
        int totalPalabras = 0;
        Map<Character, Integer> contadorLetras = new HashMap<>();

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
                double media = (double) (totalPalabras * 100) / entry.getValue();
                System.out.printf("Letra: %c, Media: %.2f%%%n", letra, media);
            }
            } catch (IOException e) {
                e.printStackTrace();
        }
    }
}
