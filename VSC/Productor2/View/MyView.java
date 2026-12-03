import java.awt.*;
import java.util.LinkedHashMap;
import java.util.Map;
import javax.swing.*;

/** Vista Swing: controles de simulación y registro de eventos. */
public class MyView extends JFrame implements IView {
    private IPresentador presenter;
    private final JLabel producersLabel = new JLabel("Productores: 0 (0 en cola)");
    private final JLabel consumersLabel = new JLabel("Consumidores: 0 (0 en cola)");
    private final JProgressBar resourceBar = new JProgressBar();
    private final JTextArea logArea = new JTextArea();
    private final Map<String, JComponent> fields = new LinkedHashMap<>();

    public MyView() { super("Productor - Consumidor (MVP)"); buildUi(); }

    private void buildUi() {
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout(8, 8));
        ((JPanel) getContentPane()).setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        JPanel status = new JPanel(new GridLayout(3, 1, 4, 4));
        status.add(producersLabel); status.add(consumersLabel);
        resourceBar.setStringPainted(true); resourceBar.setString("Recurso: 0 / 10"); status.add(resourceBar);
        add(status, BorderLayout.NORTH);

        logArea.setEditable(false);
        add(new JScrollPane(logArea), BorderLayout.CENTER);
        add(createControlPanel(), BorderLayout.EAST);
        setMinimumSize(new Dimension(790, 520));
        pack(); setLocationRelativeTo(null);
    }

    private JPanel createControlPanel() {
        JPanel form = new JPanel(new GridBagLayout());
        form.setBorder(BorderFactory.createTitledBorder("Control panel"));
        int row = 0;
        row = addNumber(form, "N. Productos", "producers", 1, row);
        row = addNumber(form, "N. Consumidores", "consumers", 1, row);
        row = addNumber(form, "N. Tipos de recursos", "resourceTypes", 1, row);
        row = addNumber(form, "Tiempo producir mín. (ms)", "minProduceTime", 1000, row);
        row = addNumber(form, "Tiempo producir máx. (ms)", "maxProduceTime", 1000, row);
        row = addNumber(form, "Tiempo consumir mín. (ms)", "minConsumeTime", 1000, row);
        row = addNumber(form, "Tiempo consumir máx. (ms)", "maxConsumeTime", 1000, row);
        row = addBoolean(form, "Recursos a producir ilimitados", "unlimitedProduced", true, row);
        row = addNumber(form, "Recursos producir mín.", "minProduced", 2, row);
        row = addNumber(form, "Recursos producir máx.", "maxProduced", 2, row);
        row = addBoolean(form, "Recursos a consumir ilimitados", "unlimitedConsumed", true, row);
        row = addNumber(form, "Recursos consumir mín.", "minConsumed", 2, row);
        row = addNumber(form, "Recursos consumir máx.", "maxConsumed", 2, row);
        row = addBoolean(form, "Control stock recursos", "stockControl", true, row);
        row = addChoice(form, "Tipo control stock", "stockMode", new String[]{"sleep", "wait-notify all"}, 1, row);
        row = addNumber(form, "Límite stock mín.", "minStock", 0, row);
        row = addNumber(form, "Límite stock máx.", "maxStock", 10, row);
        row = addBoolean(form, "Sincronizar producir/consumir", "synchronizedOperations", true, row);
        row = addChoice(form, "Tipo consumo", "consumptionMode", new String[]{"fijo", "variable"}, 0, row);
        addChoice(form, "Tipo producción", "productionMode", new String[]{"fijo", "variable"}, 0, row);

        JButton apply = new JButton("Aplicar configuración");
        apply.addActionListener(e -> applySettings());
        JPanel wrapper = new JPanel(new BorderLayout(4, 4));
        wrapper.add(new JScrollPane(form), BorderLayout.CENTER);
        wrapper.add(apply, BorderLayout.SOUTH);
        wrapper.setPreferredSize(new Dimension(330, 430));
        return wrapper;
    }

    private int addNumber(JPanel p, String label, String key, int value, int row) {
        JSpinner input = new JSpinner(new SpinnerNumberModel(value, 0, 1000000, 1));
        fields.put(key, input); return addField(p, label, input, row);
    }
    private int addBoolean(JPanel p, String label, String key, boolean value, int row) {
        JCheckBox input = new JCheckBox(); input.setSelected(value);
        fields.put(key, input); return addField(p, label, input, row);
    }
    private int addChoice(JPanel p, String label, String key, String[] choices, int selected, int row) {
        JComboBox<String> input = new JComboBox<>(choices); input.setSelectedIndex(selected);
        fields.put(key, input); return addField(p, label, input, row);
    }
    private int addField(JPanel p, String label, JComponent input, int row) {
        GridBagConstraints c = new GridBagConstraints(); c.gridy = row; c.insets = new Insets(2, 4, 2, 4); c.anchor = GridBagConstraints.WEST;
        c.gridx = 0; c.weightx = 1; c.fill = GridBagConstraints.HORIZONTAL; p.add(new JLabel(label), c);
        c.gridx = 1; c.weightx = 0; p.add(input, c); return row + 1;
    }

    private void applySettings() {
        try {
            int producers = number("producers"), consumers = number("consumers"), resourceTypes = number("resourceTypes");
            int minProduceTime = number("minProduceTime"), maxProduceTime = number("maxProduceTime");
            int minConsumeTime = number("minConsumeTime"), maxConsumeTime = number("maxConsumeTime");
            boolean unlimitedProduced = bool("unlimitedProduced"), unlimitedConsumed = bool("unlimitedConsumed");
            int minProduced = number("minProduced"), maxProduced = number("maxProduced");
            int minConsumed = number("minConsumed"), maxConsumed = number("maxConsumed");
            boolean stockControl = bool("stockControl"), synchronizedOperations = bool("synchronizedOperations");
            String stockMode = choice("stockMode"), consumptionMode = choice("consumptionMode"), productionMode = choice("productionMode");
            int minStock = number("minStock"), maxStock = number("maxStock");
            if (producers < 1 || consumers < 1 || resourceTypes < 1 || minProduceTime > maxProduceTime
                    || minConsumeTime > maxConsumeTime || minProduced < 1 || minProduced > maxProduced
                    || minConsumed < 1 || minConsumed > maxConsumed || minStock >= maxStock
                    || maxProduced > maxStock - minStock || maxConsumed > maxStock - minStock) {
                throw new IllegalArgumentException("Revisa cantidades, tiempos y límites (los rangos deben ser coherentes).");
            }
            if (presenter != null) presenter.onApplySettings(producers, consumers, resourceTypes,
                    minProduceTime, maxProduceTime, minConsumeTime, maxConsumeTime,
                    unlimitedProduced, minProduced, maxProduced, unlimitedConsumed, minConsumed, maxConsumed,
                    stockControl, stockMode, minStock, maxStock, synchronizedOperations, consumptionMode, productionMode);
        } catch (IllegalArgumentException ex) { JOptionPane.showMessageDialog(this, ex.getMessage(), "Configuración no válida", JOptionPane.WARNING_MESSAGE); }
    }
    private int number(String key) { return (Integer) ((JSpinner) fields.get(key)).getValue(); }
    private boolean bool(String key) { return ((JCheckBox) fields.get(key)).isSelected(); }
    private String choice(String key) { return (String) ((JComboBox<?>) fields.get(key)).getSelectedItem(); }

    @Override public void setPresenter(IPresentador presenter) { this.presenter = presenter; }
    @Override public void showResource(int quantity, int maxQuantity) { SwingUtilities.invokeLater(() -> { resourceBar.setMaximum(Math.max(1, maxQuantity)); resourceBar.setValue(quantity); resourceBar.setString("Recurso: " + quantity + " / " + maxQuantity); }); }
    @Override public void showProducers(int active, int waiting) { SwingUtilities.invokeLater(() -> producersLabel.setText("Productores: " + active + " (" + waiting + " en cola)")); }
    @Override public void showConsumers(int active, int waiting) { SwingUtilities.invokeLater(() -> consumersLabel.setText("Consumidores: " + active + " (" + waiting + " en cola)")); }
    @Override public void appendLog(String message) { SwingUtilities.invokeLater(() -> { logArea.append(message + "\n"); logArea.setCaretPosition(logArea.getDocument().getLength()); }); }
}
