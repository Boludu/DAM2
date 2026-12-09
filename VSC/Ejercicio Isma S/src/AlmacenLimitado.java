public class AlmacenLimitado implements Almacen {
    private int capacidad;
    private char[] datos;
    private int entrada;
    private int salida;
    private int cantidad;

    public AlmacenLimitado(int capacidad) {
        this.capacidad = capacidad;
        this.datos = new char[capacidad];
        this.entrada = 0;
        this.salida = 0;
        this.cantidad = 0;
    }

    @Override
    public void poner(char c) throws InterruptedException {

    }

    @Override
    public char sacar() throws InterruptedException {
        return ' '; // provisional, para que compile
    }
}