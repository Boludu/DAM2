public class HiloChar extends Thread {
    private char letra;

    public HiloChar(char letra) {
        this.letra = letra;
    }

    public void run() {
        String[] letras = {"A", "B", "C", "D", "E", "F", "G", "H", "I", "J"};
        for (int i = 0; i < 10; i++) {
            System.out.println("Hilo " + letra + ": " + letras[i]);
        }
    }
    
}
