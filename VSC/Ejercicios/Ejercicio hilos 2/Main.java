public class Main {
    public synchronized static void main(String[] args) throws InterruptedException {

        HiloNum hilo1 = new HiloNum(1);
        HiloChar hilo2 = new HiloChar('A');

        hilo1.start();
        hilo1.join();
        hilo2.start();
    }
}