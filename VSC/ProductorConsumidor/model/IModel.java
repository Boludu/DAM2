package model;

public interface IModel {
    void configure(Config config);
    void start();
    void stop();
    void setLight(Light light);
    void produce(int type, String who) throws InterruptedException;
    void consume(int type, String who) throws InterruptedException;
}
