public class HiloNum extends Thread {
    private int num;

    public HiloNum(int num) {
        this.num = num;
    }

    public void run() {
        for (int i = 0; i < 10; i++) {
            System.out.println("Hilo " + num + ": " + i);
        }
    }
}
