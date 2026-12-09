public class Productor extends Thread {
    private Almacen almacen;
    private int cantidad;
    private int total;

    public Productor(String nombre, Almacen almacen, int cantidad) {
        super(nombre);
        this.almacen = almacen;
        this.cantidad = cantidad;
        this.total = 0;
    }

    @Override
    public void run() {

    }

    public int getTotal() {
        return 0;
    }
}