package Model;
public class MyModel {
    public static void main(String[] args) throws InterruptedException {
        Resource resource = new Resource(0);

        Thread producer = new Thread(new Producer(resource), "Producer");
        Thread consumer   = new Thread(new Consumer(resource), "Consumer");

        producer.start();
        consumer.start();

        producer.join();
        consumer.join();

        System.out.println("Final: " + resource.getQuantity()); // 0
    }
}
