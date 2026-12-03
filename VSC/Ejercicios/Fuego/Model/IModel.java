package Model;

import Presenter.IPresenter;

public interface IModel {
    void setPresenter(IPresenter presenter);
    void start();
    int[] getFrame();
    int getWidth();
    int getHeight();
}