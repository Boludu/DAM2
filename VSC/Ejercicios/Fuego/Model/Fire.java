package Model;

import java.util.Random;

public class Fire {

    private int width;
    private int height;
    private int[][] temps;          // temperaturas de 0 a 255
    private boolean[] coolPoints;   // solo para la fila de abajo
    private Random random = new Random();

    public Fire(int width, int height) {
        this.width = width;
        this.height = height;
        this.temps = new int[height][width];
        this.coolPoints = new boolean[width];
    }

    // El 20% de los huecos de la base serán fríos
    public void setCoolPoints() {
        for (int x = 0; x < width; x++) {
            coolPoints[x] = Math.random() < 0.2;
        }
    }

    public void evolveSparks() {
        int last = height - 1;
        for (int x = 0; x < width; x++) {
            if (coolPoints[x]) {
                temps[last][x] = 0;
            } else {
                temps[last][x] = 255;
            }
        }
    }

    public void updateTemperatures() {
    for (int y = 0; y < height - 1; y++) {

        int rowCool = rowCooling();            // se sortea una vez por fila

        for (int x = 0; x < width; x++) {
            int left  = Math.max(x - 1, 0);
            int right = Math.min(x + 1, width - 1);

            int sum = temps[y + 1][left]
                    + temps[y + 1][x]
                    + temps[y + 1][right]
                    + temps[y][x];

            int t = sum / 4 - rowCool - random.nextInt(2);   // fila + pequeña variación por celda
            if (t < 0) t = 0;

            temps[y][x] = t;
        }
    }
}

    private int rowCooling() {
    return random.nextInt(4);      // 0 a 3
    }

    public int getTemperature(int x, int y) {
        return temps[y][x];
    }

    public int getWidth()  { return width; }
    
    public int getHeight() { return height; }
}
