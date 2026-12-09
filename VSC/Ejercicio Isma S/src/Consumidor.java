public class Consumidor extends Thread {
    private Almacen almacen;
    private int cantidad;
    private Visor mostrar;
    private int total;

    public Consumidor(String nombre, Almacen almacen, int cantidad) {
        super(nombre);
        this.almacen = almacen;
        this.cantidad = cantidad;
        this.mostrar = new Visor();
        this.total = 0;
    }

    @Override
    public void run() {
        // TODO
    }

    public int getTotal() {
        // TODO
        return 0;
    }
}