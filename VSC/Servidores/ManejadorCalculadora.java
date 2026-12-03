import java.io.*;
import java.net.*;

// Hilo que atiende a un cliente de la calculadora.
// Comandos: SUMA a b | RESTA a b | MULT a b | DIV a b | bye
public class ManejadorCalculadora extends Thread {
    private Socket sock;

    public ManejadorCalculadora(Socket s) {
        sock = s;
    }

    public void run() {
        try (BufferedReader in = new BufferedReader(new InputStreamReader(sock.getInputStream()));
             PrintWriter out = new PrintWriter(sock.getOutputStream(), true)) {
            procesar(in, out);
            sock.close();
            System.out.println("Cliente desconectado (calculadora)");
        } catch (IOException e) {
            System.out.println("Error con el cliente: " + e);
        }
    }

    private void procesar(BufferedReader in, PrintWriter out) throws IOException {
        String linea;
        while ((linea = in.readLine()) != null) {
            System.out.println("[Calc] Recibido: " + linea);
            if (linea.trim().equalsIgnoreCase("bye")) {
                out.println("Adios");
                break;
            }
            out.println(calcular(linea));
        }
    }

    private String calcular(String linea) {
        String[] p = linea.trim().split("\\s+");
        if (p.length != 3) return "Formato: OPERACION a b (SUMA, RESTA, MULT, DIV)";
        try {
            double a = Double.parseDouble(p[1]);
            double b = Double.parseDouble(p[2]);
            switch (p[0].toUpperCase()) {
                case "SUMA":  return String.valueOf(a + b);
                case "RESTA": return String.valueOf(a - b);
                case "MULT":  return String.valueOf(a * b);
                case "DIV":
                    if (b == 0) return "Error: division por cero";
                    return String.valueOf(a / b);
                default: return "Operacion desconocida";
            }
        } catch (NumberFormatException e) {
            return "Error: los operandos deben ser numeros";
        }
    }
}
