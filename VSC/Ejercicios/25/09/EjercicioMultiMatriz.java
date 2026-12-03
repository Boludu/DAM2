public class EjercicioMultiMatriz {
    public static void main(String[] args) {
        int[][] matriz1 = new int[3][3];
        int[][] matriz2 = new int[3][3];

        // Llenar la primera matriz con valores
        for (int i = 0; i < matriz1.length; i++) {
            for (int j = 0; j < matriz1[i].length; j++) {
                matriz1[i][j] = (i + 4) * (j + 2); // Ejemplo: llenar con el producto de los índices
            }
        }

        // Llenar la segunda matriz con valores
        for (int i = 0; i < matriz2.length; i++) {
            for (int j = 0; j < matriz2[i].length; j++) {
                matriz2[i][j] = (i + 1) * (j + 3); // Ejemplo: llenar con el producto de los índices
            }
        }

        // Multiplicar las dos matrices
        int[][] resultado = new int[3][3];
        for (int i = 0; i < resultado.length; i++) {
            for (int j = 0; j < resultado[i].length; j++) {
                resultado[i][j] = 0;
                for (int k = 0; k < matriz1[0].length; k++) {
                    resultado[i][j] += matriz1[i][k] * matriz2[k][j];
                }
            }
        }
    }
}