public class EjercicioCalendario {
    public static void main(String[] args) {
        String[] meses = {
            "Enero", "Febrero", "Marzo", "Abril",
            "Mayo", "Junio", "Julio", "Agosto",
            "Septiembre", "Octubre", "Noviembre", "Diciembre"
        };
 
        int[] dias = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};


        String[] diasSemana = {"Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"};


        for (int i = 0; i < meses.length; i++) {
            System.out.println(meses[i].toUpperCase());
            System.out.println();
            for (int j = 0; j < dias[i]; j++) {
                int diaSemana = (j) % 7;
                System.out.println(diasSemana[diaSemana] + ", " + (j + 1));
                if (diaSemana == 6) {
                    System.out.println();
                }
            }
            System.out.println();
        }
    }
}
