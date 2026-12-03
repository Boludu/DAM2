public class EjercicioAsterisco {
    public static void main(String[] args) {
        int length = 9;
        for (int i = 1; i <= length; i++) {
            for (int j = 1; j <= length; j++) {
                if (j == i || j == length - i + 1 || i == length / 2 + 1 || j == length / 2 + 1) {
                    System.out.print("* ");
                } else {
                    System.out.print("  ");
                }
            }
            System.out.println();
        }
    }
}
