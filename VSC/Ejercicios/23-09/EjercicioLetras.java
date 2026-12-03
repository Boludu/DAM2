import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

public class EjercicioLetras {
    public static void main(String[] args) throws IOException {
        Map<Character, Integer> contadorLetras = new HashMap<>();

        try (
            FileReader fr = new FileReader("spanish.lst");
            BufferedReader br = new BufferedReader(fr);
        ){
            String palabras = br.readLine();
            if (palabras != null) {
                for (int i = 0; i < palabras.length(); i++) {
                    char letra = palabras.charAt(i);
                    if (Character.isLetter(letra)) {
                        contadorLetras.put(letra, contadorLetras.getOrDefault(letra, 0) + 1);
                    }
                }
                palabras = br.readLine();
            }
        } catch (IOException e) {
            System.out.println("Error al leer el archivo: " + e.getMessage());
        }

        for (Map.Entry<Character, Integer> entry : contadorLetras.entrySet()) {
            System.out.println("Letra: " + entry.getKey() + ", Contador: " + entry.getValue());
        }
    }
};