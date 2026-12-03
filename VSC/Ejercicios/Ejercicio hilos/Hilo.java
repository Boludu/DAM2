public class Hilo extends Thread {
    private String nombre;
    private long startTime = System.nanoTime();
    private long endTime = System.nanoTime();
    private long elapsedTime = endTime - startTime;
    


    public Hilo(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public void run() {
        String[] cars = {"@", "#", "$", "%", "&", "*", "+", "=", "?", "!"};

        for (int i = 0; i < 1000; i++) {
            for (int j = 0; j < 10; j++) {
                System.out.println(nombre + " - Carácter: " + cars[j]);
                
                System.out.println("Timepo: " + elapsedTime + " nanosegundos");
            }
        }
    }
    
}
