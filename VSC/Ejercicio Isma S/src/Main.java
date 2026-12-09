public class Main {
    public static void main(String[] args) throws InterruptedException {
        Almacen almacen = new AlmacenLimitado(5);

        Productor[] productores = new Productor[2];
        Consumidor[] consumidores = new Consumidor[2];

        for (int i = 0; i < productores.length; i++) {
            productores[i] = new Productor("Productor " + (i + 1), almacen, 10);
            productores[i].start();
        }
        for (int i = 0; i < consumidores.length; i++) {
            consumidores[i] = new Consumidor("Consumidor " + (i + 1), almacen, 10);
            consumidores[i].start();
        }

        for (Productor p : productores) {
            p.join();
        }
        for (Consumidor c : consumidores) {
            c.join();
        }

        int totalProducido = 0;
        for (Productor p : productores) {
            Visor.mostrar(p.getName() + " produjo " + p.getTotal());
            totalProducido += p.getTotal();
        }
        int totalConsumido = 0;
        for (Consumidor c : consumidores) {
            Visor.mostrar(c.getName() + " consumió " + c.getTotal());
            totalConsumido += c.getTotal();
        }

        Visor.mostrar("Total producido: " + totalProducido);
        Visor.mostrar("Total consumido: " + totalConsumido);
    }
}