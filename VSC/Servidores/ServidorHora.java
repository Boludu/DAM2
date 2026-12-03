import java.io.*;
import java.net.*;

// Servidor TCP multihilo: responde con la hora o la fecha (puerto 1234)
public class ServidorHora {
    private static final int PUERTO = 1234;

    public ServidorHora() {
        try (ServerSocket serverSock = new ServerSocket(PUERTO)) {
            System.out.println("Servidor de hora esperando en el puerto " + PUERTO);
            while (true) {
                Socket clienteSock = serverSock.accept();   // espera a un cliente
                System.out.println("Cliente conectado: " + clienteSock.getInetAddress());
                new ManejadorHora(clienteSock).start();     // un hilo por cliente
            }
        } catch (IOException e) {
            System.out.println("Error en el servidor: " + e);
        }
    }

    public static void main(String[] args) {
        new ServidorHora();
    }
}
