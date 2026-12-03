public class Primerhilo implements Runnable {
    @Override
    public void run() {
        System.out.println("Ejecutando en " + Thread.currentThread().getName());
    }

    public static void main(String[] args) {
        Thread hilo1 = new Thread(new Primerhilo(), "Hilo1");
        Thread hilo2 = new Thread(new Primerhilo(), "Hilo2");

        hilo1.start();
        hilo2.start();
    }
}