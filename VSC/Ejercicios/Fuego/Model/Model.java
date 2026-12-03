package Model;

import Presenter.IPresenter;

public class Model implements Runnable, IModel {
    
    private Palette palette;
    private Fire fire;
    private Render render;
    private IPresenter presenter;
    private volatile boolean running;
    
    public Model(int width, int height) {
        palette = new Palette();
        fire = new Fire(width, height);
        render = new Render();
    }
    
    @Override
    public void setPresenter(IPresenter presenter) {
        this.presenter = presenter;
    }

    @Override
    public synchronized void start() {
        if (running) {
            return;
        }
        running = true;
        new Thread(this, "fire-model").start();
    }

    @Override
    public void run() {
        while (running) {
            fire.setCoolPoints();
            fire.evolveSparks();
            fire.updateTemperatures();
            if (presenter != null) {
                presenter.onFrameReady();
            }
            try {
                Thread.sleep(30);
            } catch (InterruptedException e) {
                running = false;
                Thread.currentThread().interrupt();
            }
        }
    }

    @Override
    public int[] getFrame() {
        return render.render(fire, palette);
    }

    @Override
    public int getWidth() {
        return fire.getWidth();
    }

    @Override
    public int getHeight() {
        return fire.getHeight();
    }

}