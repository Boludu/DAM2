package view;

import java.awt.*;
import java.util.ArrayList;
import java.util.List;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import javax.swing.text.BadLocationException;

import model.Config;
import model.Light;
import presenter.IPresenter;

/** Vista: control panel + data panel + semáforo (con su hilo). Sin lógica de negocio. */
public class View extends JFrame implements IView {
    private IPresenter presenter;
    private Semaforo semaforo;

    // --- control panel
    private final JSpinner sNP = spin(3, 1, 50, 1);
    private final JSpinner sNC = spin(3, 1, 50, 1);
    private final JSpinner sNT = spin(3, 1, Config.RECURSOS.length, 1);
    private final JSpinner sTP = spin(500, 0, 60000, 50);
    private final JSpinner sTC = spin(700, 0, 60000, 50);
    private final JSpinner sRP = spin(10, 1, 10000, 1);
    private final JSpinner sRC = spin(10, 1, 10000, 1);
    private final JCheckBox chkStock = new JCheckBox("Control stock", true);
    private final JComboBox<Config.ModeStock> cbModeStock = new JComboBox<>(Config.ModeStock.values());
    private final JSpinner sMin = spin(0, 0, 1000, 1);
    private final JSpinner sMax = spin(5, 1, 1000, 1);
    private final JCheckBox chkSync = new JCheckBox("Sincronització", true);
    private final JComboBox<Config.TipusActor> cbTipP = new JComboBox<>(Config.TipusActor.values());
    private final JComboBox<Config.TipusActor> cbTipC = new JComboBox<>(Config.TipusActor.values());
    private final JSpinner sRoig = spin(3000, 200, 60000, 100);
    private final JSpinner sVerd = spin(3000, 200, 60000, 100);
    private final List<JComponent> inputs = new ArrayList<>();
    private final JButton btnStart = new JButton("Start");
    private final JButton btnStop = new JButton("Stop");

    // --- data panel
    private final DefaultTableModel tableModel = new DefaultTableModel(new Object[]{"Recurs", "Stock"}, 0) {
        @Override public boolean isCellEditable(int r, int c) { return false; }
    };
    private final JLabel lblTotals = new JLabel("Produïts: 0   Consumits: 0");
    private final JTextArea log = new JTextArea();
    private final SemaforoPanel semaforoPanel = new SemaforoPanel();

    public View() {
        super("Productor / Consumidor - MVP");
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout(8, 8));

        add(buildControlPanel(), BorderLayout.WEST);

        JPanel data = new JPanel(new BorderLayout(4, 4));
        data.setBorder(BorderFactory.createTitledBorder("Data panel"));
        data.add(lblTotals, BorderLayout.NORTH);
        data.add(new JScrollPane(new JTable(tableModel)), BorderLayout.CENTER);

        JPanel center = new JPanel(new BorderLayout(8, 8));
        center.add(data, BorderLayout.CENTER);
        center.add(semaforoPanel, BorderLayout.EAST);
        add(center, BorderLayout.CENTER);

        log.setEditable(false);
        JScrollPane logScroll = new JScrollPane(log);
        logScroll.setPreferredSize(new Dimension(100, 150));
        logScroll.setBorder(BorderFactory.createTitledBorder("Log"));
        add(logScroll, BorderLayout.SOUTH);

        btnStop.setEnabled(false);
        btnStart.addActionListener(e -> presenter.onStart());
        btnStop.addActionListener(e -> presenter.onStop());
        chkStock.addActionListener(e -> updateStockEnabled());

        setSize(900, 620);
        setLocationRelativeTo(null);
    }

    private JPanel buildControlPanel() {
        JPanel grid = new JPanel(new GridLayout(0, 2, 6, 4));
        row(grid, "N. Productors", sNP);
        row(grid, "N. Consumidors", sNC);
        row(grid, "N. Tipus de recurs", sNT);
        row(grid, "Temps productor (ms)", sTP);
        row(grid, "Temps consumidor (ms)", sTC);
        row(grid, "Recursos a produir", sRP);
        row(grid, "Recursos a consumir", sRC);
        row(grid, "", chkStock);
        row(grid, "Tipus control stock", cbModeStock);
        row(grid, "Límit mínim", sMin);
        row(grid, "Límit màxim", sMax);
        row(grid, "", chkSync);
        row(grid, "Tipus productor", cbTipP);
        row(grid, "Tipus consumidor", cbTipC);
        row(grid, "Temps semàfor roig (ms)", sRoig);
        row(grid, "Temps semàfor verd (ms)", sVerd);

        JPanel buttons = new JPanel(new GridLayout(1, 2, 6, 0));
        buttons.add(btnStart);
        buttons.add(btnStop);

        JPanel p = new JPanel(new BorderLayout(4, 8));
        p.setBorder(BorderFactory.createTitledBorder("Control panel"));
        p.add(grid, BorderLayout.NORTH);
        p.add(buttons, BorderLayout.SOUTH);
        return p;
    }

    private void row(JPanel p, String label, JComponent c) {
        p.add(new JLabel(label));
        p.add(c);
        inputs.add(c);
    }

    private static JSpinner spin(int v, int min, int max, int step) {
        return new JSpinner(new SpinnerNumberModel(v, min, max, step));
    }

    private void updateStockEnabled() {
        boolean on = chkStock.isSelected();
        cbModeStock.setEnabled(on);
        sMin.setEnabled(on);
        sMax.setEnabled(on);
    }

    private static void ui(Runnable r) {
        if (SwingUtilities.isEventDispatchThread()) r.run();
        else SwingUtilities.invokeLater(r);
    }

    // ------------------------------------------------------------ IView

    @Override
    public void setPresenter(IPresenter presenter) {
        this.presenter = presenter;
    }

    @Override
    public Config getConfig() {
        Config c = new Config();
        c.nProductors = (Integer) sNP.getValue();
        c.nConsumidors = (Integer) sNC.getValue();
        c.nTipusRecurs = (Integer) sNT.getValue();
        c.tempsProductor = (Integer) sTP.getValue();
        c.tempsConsumidor = (Integer) sTC.getValue();
        c.recursosAProduir = (Integer) sRP.getValue();
        c.recursosAConsumir = (Integer) sRC.getValue();
        c.controlStock = chkStock.isSelected();
        c.modeStock = (Config.ModeStock) cbModeStock.getSelectedItem();
        c.limitMin = (Integer) sMin.getValue();
        c.limitMax = (Integer) sMax.getValue();
        c.sincronitzacio = chkSync.isSelected();
        c.tipusProductor = (Config.TipusActor) cbTipP.getSelectedItem();
        c.tipusConsumidor = (Config.TipusActor) cbTipC.getSelectedItem();
        c.tempsRoig = (Integer) sRoig.getValue();
        c.tempsVerd = (Integer) sVerd.getValue();
        return c;
    }

    @Override
    public void showData(int[] stock, int produced, int consumed) {
        ui(() -> {
            tableModel.setRowCount(0);
            for (int i = 0; i < stock.length; i++) {
                tableModel.addRow(new Object[]{Config.RECURSOS[i], stock[i]});
            }
            lblTotals.setText("Produïts: " + produced + "   Consumits: " + consumed);
        });
    }

    @Override
    public void appendLog(String line) {
        ui(() -> {
            log.append(line + "\n");
            if (log.getLineCount() > 500) {
                try {
                    log.replaceRange("", 0, log.getLineEndOffset(100));
                } catch (BadLocationException ignored) { }
            }
            log.setCaretPosition(log.getDocument().getLength());
        });
    }

    @Override
    public void clearLog() {
        ui(() -> log.setText(""));
    }

    @Override
    public void showError(String message) {
        ui(() -> JOptionPane.showMessageDialog(this, message, "Error", JOptionPane.ERROR_MESSAGE));
    }

    @Override
    public void setRunning(boolean running) {
        ui(() -> {
            for (JComponent c : inputs) c.setEnabled(!running);
            if (!running) updateStockEnabled();
            btnStart.setEnabled(!running);
            btnStop.setEnabled(running);
        });
    }

    @Override
    public void setLight(Light light) {
        semaforoPanel.setLight(light);
    }

    @Override
    public synchronized void startSemaphore(int redMs, int greenMs) {
        stopSemaphore();
        semaforo = new Semaforo(presenter, redMs, greenMs);
        semaforo.start();
    }

    @Override
    public synchronized void stopSemaphore() {
        if (semaforo != null) {
            semaforo.aturar(); // interrupt + join
            semaforo = null;
        }
    }
}
