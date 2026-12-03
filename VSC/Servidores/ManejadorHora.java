import java.io.*;
import java.net.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

// Hilo que atiende a un cliente del servidor de hora
public class ManejadorHora extends Thread {
    private Socket sock;

    public ManejadorHora(Socket s) {
        sock = s;
    }

    public void run() {
        try (BufferedReader in = new BufferedReader(new InputStreamReader(sock.getInputStream()));
             PrintWriter out = new PrintWriter(sock.getOutputStream(), true)) {
            procesar(in, out);
            sock.close();
            System.out.println("Cliente desconectado (hora)");
        } catch (IOException e) {
            System.out.println("Error con el cliente: " + e);
        }
    }

    private void procesar(BufferedReader in, PrintWriter out) throws IOException {
        String linea;
        while ((linea = in.readLine()) != null) {
            System.out.println("[Hora] Recibido: " + linea);
            if (linea.trim().equalsIgnoreCase("bye")) {
                out.println("Adios");
                break;
            } else if (linea.trim().equalsIgnoreCase("HORA")) {
                out.println(LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss")));
            } else if (linea.trim().equalsIgnoreCase("FECHA")) {
                out.println(LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
            } else {
                out.println("Comando no valido. Usa HORA, FECHA o bye");
            }
        }
    }
}
