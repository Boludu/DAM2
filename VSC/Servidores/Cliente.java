import java.io.*;
import java.net.*;

// Cliente que se conecta a los dos servidores.
// HORA / FECHA -> servidor de hora (1234); SUMA/RESTA/MULT/DIV a b -> calculadora (1235)
public class Cliente {
    private static final int PUERTO_HORA = 1234;
    private static final int PUERTO_CALC = 1235;

    public static void main(String[] args) {
        // Uso: java Cliente [ip_del_servidor]  (por defecto localhost)
        final String HOST = (args.length > 0) ? args[0] : "localhost";
        try (Socket sockHora = new Socket(HOST, PUERTO_HORA);
             Socket sockCalc = new Socket(HOST, PUERTO_CALC);
             BufferedReader inHora = new BufferedReader(new InputStreamReader(sockHora.getInputStream()));
             PrintWriter outHora = new PrintWriter(sockHora.getOutputStream(), true);
             BufferedReader inCalc = new BufferedReader(new InputStreamReader(sockCalc.getInputStream()));
             PrintWriter outCalc = new PrintWriter(sockCalc.getOutputStream(), true);
             BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in))) {

            System.out.println("Conectado a los dos servidores.");
            System.out.println("Comandos: HORA | FECHA | SUMA a b | RESTA a b | MULT a b | DIV a b | salir");

            String linea;
            while (true) {
                System.out.print("> ");
                linea = teclado.readLine();
                if (linea == null || linea.trim().equalsIgnoreCase("salir")) {
                    outHora.println("bye");
                    outCalc.println("bye");
                    break;
                }
                String cmd = linea.trim().toUpperCase();
                if (cmd.equals("HORA") || cmd.equals("FECHA")) {
                    outHora.println(linea);
                    System.out.println("Servidor hora: " + inHora.readLine());
                } else if (!cmd.isEmpty()) {
                    outCalc.println(linea);
                    System.out.println("Servidor calculadora: " + inCalc.readLine());
                }
            }
            System.out.println("Cliente cerrado.");
        } catch (UnknownHostException e) {
            System.out.println("Host desconocido: " + e);
        } catch (IOException e) {
            System.out.println("Error de conexion (¿estan arrancados los servidores?): " + e);
        }
    }
}
