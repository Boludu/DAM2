package Presenter;

import Model.IModel;
import View.IView;

public class Presenter implements IPresenter {

    private IModel model;
    private IView view;

    public Presenter(IModel model, IView view) {
        this.model = model;
        this.view = view;
        model.setPresenter(this);
    }

    public void start() {
        model.start();
    }

    @Override
    public void onFrameReady() {
        view.showFrame(model.getFrame(), model.getWidth(), model.getHeight());
    }
}
