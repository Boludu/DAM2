public class EjercicioSumaImpares {
    public static void main(String[] args) {
        int j = 0;
        for (int i = 0; i < 100; i++) {
            if (i % 2 != 0) {
                j = i + j;
            }
        }


        System.out.println("La suma de los numeros impares es: " + j);
    }
}
