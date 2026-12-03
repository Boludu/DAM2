public class Main {
    public static void main(String[] args) {
        Hilo hilo = new Hilo("Hilo");
        
        for (int i = 0; i < 10; i++) {
            hilo.start();
        }

    }
}
