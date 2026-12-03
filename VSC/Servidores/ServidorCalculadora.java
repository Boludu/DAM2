import java.io.*;
import java.net.*;

// Servidor TCP multihilo: calculadora basica (puerto 1235)
public class ServidorCalculadora {
    private static final int PUERTO = 1235;

    public ServidorCalculadora() {
        try (ServerSocket serverSock = new ServerSocket(PUERTO)) {
            System.out.println("Servidor de calculadora esperando en el puerto " + PUERTO);
            while (true) {
                Socket clienteSock = serverSock.accept();
                System.out.println("Cliente conectado: " + clienteSock.getInetAddress());
                new ManejadorCalculadora(clienteSock).start();
            }
        } catch (IOException e) {
            System.out.println("Error en el servidor: " + e);
        }
    }

    public static void main(String[] args) {
        new ServidorCalculadora();
    }
}
