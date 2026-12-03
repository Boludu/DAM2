import javax.swing.*;
import java.awt.*;

/**
 * Ejemplos basicos de GridBagLayout.
 * Compilar: javac EjemplosGridBagLayout.java
 * Ejecutar: java EjemplosGridBagLayout
 *
 * Campos clave de GridBagConstraints:
 *  gridx, gridy       -> columna y fila (empiezan en 0)
 *  gridwidth/height   -> cuantas columnas/filas ocupa el componente
 *  weightx, weighty   -> como se reparte el espacio sobrante (0 = no crece)
 *  fill               -> NONE, HORIZONTAL, VERTICAL, BOTH
 *  anchor             -> posicion dentro de su celda (CENTER, NORTH, WEST...)
 *  insets             -> margen externo (arriba, izquierda, abajo, derecha)
 *  ipadx, ipady       -> relleno interno (agranda el componente)
 */
public class EjemplosGridBagLayout {

    public static void main(String[] args) {
        SwingUtilities.invokeLater(EjemplosGridBagLayout::crearMenu);
    }

    // ------------------------------------------------------------------
    // Menu para lanzar cada ejemplo
    // ------------------------------------------------------------------
    private static void crearMenu() {
        JFrame menu = new JFrame("Ejemplos GridBagLayout");
        menu.setLayout(new GridLayout(0, 1, 5, 5));
        menu.getRootPane().setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        agregarBoton(menu, "1. Cuadricula basica (gridx, gridy)", EjemplosGridBagLayout::ejemplo1Basico);
        agregarBoton(menu, "2. Ocupar varias celdas (gridwidth/gridheight)", EjemplosGridBagLayout::ejemplo2Span);
        agregarBoton(menu, "3. Pesos (weightx / weighty)", EjemplosGridBagLayout::ejemplo3Pesos);
        agregarBoton(menu, "4. Relleno (fill)", EjemplosGridBagLayout::ejemplo4Fill);
        agregarBoton(menu, "5. Alineacion (anchor)", EjemplosGridBagLayout::ejemplo5Anchor);
        agregarBoton(menu, "6. Margenes (insets) y relleno (ipadx/ipady)", EjemplosGridBagLayout::ejemplo6Insets);
        agregarBoton(menu, "7. Formulario de login", EjemplosGridBagLayout::ejemplo7Login);
        agregarBoton(menu, "8. Fin de fila (REMAINDER / RELATIVE)", EjemplosGridBagLayout::ejemplo8Remainder);
        agregarBoton(menu, "9. Formulario completo con metodo auxiliar", EjemplosGridBagLayout::ejemplo9Completo);

        menu.pack();
        menu.setLocationRelativeTo(null);
        menu.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        menu.setVisible(true);
    }

    private static void agregarBoton(JFrame menu, String texto, Runnable accion) {
        JButton b = new JButton(texto);
        b.addActionListener(e -> accion.run());
        menu.add(b);
    }

    private static JFrame nuevaVentana(String titulo) {
        JFrame f = new JFrame(titulo);
        f.setLayout(new GridBagLayout()); // Se asigna el layout
        f.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        return f;
    }

    private static void mostrar(JFrame f) {
        f.pack();
        f.setLocationRelativeTo(null);
        f.setVisible(true);
    }

    // ------------------------------------------------------------------
    // 1. Cuadricula basica: cada componente va en una celda (gridx, gridy)
    // ------------------------------------------------------------------
    private static void ejemplo1Basico() {
        JFrame f = nuevaVentana("1. Basico");
        GridBagConstraints c = new GridBagConstraints();

        c.gridx = 0; c.gridy = 0;
        f.add(new JButton("(0,0)"), c);

        c.gridx = 1; c.gridy = 0;
        f.add(new JButton("(1,0)"), c);

        c.gridx = 0; c.gridy = 1;
        f.add(new JButton("(0,1)"), c);

        c.gridx = 1; c.gridy = 1;
        f.add(new JButton("(1,1)"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 2. gridwidth / gridheight: un componente ocupa varias celdas
    // ------------------------------------------------------------------
    private static void ejemplo2Span() {
        JFrame f = nuevaVentana("2. Span");
        GridBagConstraints c = new GridBagConstraints();
        c.fill = GridBagConstraints.BOTH; // para que se note que ocupan mas celdas

        // Ocupa 3 columnas
        c.gridx = 0; c.gridy = 0; c.gridwidth = 3;
        f.add(new JButton("Ocupa 3 columnas"), c);

        // Ocupa 2 filas
        c.gridx = 0; c.gridy = 1; c.gridwidth = 1; c.gridheight = 2;
        f.add(new JButton("2 filas"), c);

        c.gridheight = 1;
        c.gridx = 1; c.gridy = 1;
        f.add(new JButton("B"), c);

        c.gridx = 2; c.gridy = 1;
        f.add(new JButton("C"), c);

        c.gridx = 1; c.gridy = 2; c.gridwidth = 2;
        f.add(new JButton("Ocupa 2 columnas"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 3. weightx / weighty: reparto del espacio al redimensionar
    //    Prueba a agrandar la ventana con el raton.
    // ------------------------------------------------------------------
    private static void ejemplo3Pesos() {
        JFrame f = nuevaVentana("3. Pesos");
        GridBagConstraints c = new GridBagConstraints();
        c.fill = GridBagConstraints.BOTH;

        c.gridy = 0;

        c.gridx = 0; c.weightx = 1.0; c.weighty = 1.0;
        f.add(new JButton("peso 1"), c);

        c.gridx = 1; c.weightx = 2.0; // recibe el doble de espacio extra
        f.add(new JButton("peso 2"), c);

        c.gridx = 2; c.weightx = 0.0; // no crece
        f.add(new JButton("peso 0 (fijo)"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 4. fill: como se estira el componente dentro de su celda
    // ------------------------------------------------------------------
    private static void ejemplo4Fill() {
        JFrame f = nuevaVentana("4. Fill");
        f.setSize(450, 300);
        GridBagConstraints c = new GridBagConstraints();
        c.weightx = 1.0; c.weighty = 1.0; // celdas grandes para ver el efecto
        c.insets = new Insets(5, 5, 5, 5);

        c.gridx = 0; c.gridy = 0; c.fill = GridBagConstraints.NONE;
        f.add(new JButton("NONE"), c);

        c.gridx = 1; c.gridy = 0; c.fill = GridBagConstraints.HORIZONTAL;
        f.add(new JButton("HORIZONTAL"), c);

        c.gridx = 0; c.gridy = 1; c.fill = GridBagConstraints.VERTICAL;
        f.add(new JButton("VERTICAL"), c);

        c.gridx = 1; c.gridy = 1; c.fill = GridBagConstraints.BOTH;
        f.add(new JButton("BOTH"), c);

        f.setLocationRelativeTo(null);
        f.setVisible(true); // sin pack() para respetar el tamano fijado
    }

    // ------------------------------------------------------------------
    // 5. anchor: posicion del componente dentro de su celda (fill = NONE)
    // ------------------------------------------------------------------
    private static void ejemplo5Anchor() {
        JFrame f = nuevaVentana("5. Anchor");
        f.setSize(450, 300);
        GridBagConstraints c = new GridBagConstraints();
        c.weightx = 1.0; c.weighty = 1.0;
        c.fill = GridBagConstraints.NONE;

        int[] anclas = {
            GridBagConstraints.NORTHWEST, GridBagConstraints.NORTH, GridBagConstraints.NORTHEAST,
            GridBagConstraints.WEST,      GridBagConstraints.CENTER, GridBagConstraints.EAST,
            GridBagConstraints.SOUTHWEST, GridBagConstraints.SOUTH,  GridBagConstraints.SOUTHEAST
        };
        String[] nombres = {
            "NW", "N", "NE",
            "W", "CENTER", "E",
            "SW", "S", "SE"
        };

        for (int i = 0; i < 9; i++) {
            c.gridx = i % 3;
            c.gridy = i / 3;
            c.anchor = anclas[i];
            f.add(new JButton(nombres[i]), c);
        }

        f.setLocationRelativeTo(null);
        f.setVisible(true);
    }

    // ------------------------------------------------------------------
    // 6. insets (margen externo) e ipadx/ipady (relleno interno)
    // ------------------------------------------------------------------
    private static void ejemplo6Insets() {
        JFrame f = nuevaVentana("6. Insets e ipad");
        GridBagConstraints c = new GridBagConstraints();

        // Sin margen
        c.gridx = 0; c.gridy = 0;
        f.add(new JButton("Sin margen"), c);

        // Con margen: new Insets(arriba, izquierda, abajo, derecha)
        c.gridx = 1; c.gridy = 0;
        c.insets = new Insets(20, 20, 20, 20);
        f.add(new JButton("Insets 20"), c);

        // Relleno interno: hace el boton mas grande
        c.gridx = 2; c.gridy = 0;
        c.insets = new Insets(0, 0, 0, 0);
        c.ipadx = 40; c.ipady = 30;
        f.add(new JButton("ipadx 40 / ipady 30"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 7. Formulario de login: etiquetas a la izquierda, campos a la derecha
    // ------------------------------------------------------------------
    private static void ejemplo7Login() {
        JFrame f = nuevaVentana("7. Login");
        GridBagConstraints c = new GridBagConstraints();
        c.insets = new Insets(5, 5, 5, 5);

        // Fila 0: Usuario
        c.gridx = 0; c.gridy = 0;
        c.anchor = GridBagConstraints.EAST; // etiqueta pegada a la derecha
        f.add(new JLabel("Usuario:"), c);

        c.gridx = 1; c.gridy = 0;
        c.anchor = GridBagConstraints.WEST;
        c.fill = GridBagConstraints.HORIZONTAL;
        c.weightx = 1.0;
        f.add(new JTextField(15), c);

        // Fila 1: Contrasena
        c.gridx = 0; c.gridy = 1;
        c.fill = GridBagConstraints.NONE;
        c.weightx = 0;
        c.anchor = GridBagConstraints.EAST;
        f.add(new JLabel("Contrasena:"), c);

        c.gridx = 1; c.gridy = 1;
        c.anchor = GridBagConstraints.WEST;
        c.fill = GridBagConstraints.HORIZONTAL;
        c.weightx = 1.0;
        f.add(new JPasswordField(15), c);

        // Fila 2: Boton centrado ocupando 2 columnas
        c.gridx = 0; c.gridy = 2;
        c.gridwidth = 2;
        c.fill = GridBagConstraints.NONE;
        c.weightx = 0;
        c.anchor = GridBagConstraints.CENTER;
        f.add(new JButton("Entrar"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 8. REMAINDER / RELATIVE: marcar el final de una fila sin contar columnas
    // ------------------------------------------------------------------
    private static void ejemplo8Remainder() {
        JFrame f = nuevaVentana("8. REMAINDER");
        GridBagConstraints c = new GridBagConstraints();
        c.fill = GridBagConstraints.HORIZONTAL;
        c.weightx = 1.0;

        // Si no se indica gridx/gridy se usa RELATIVE: va a la derecha del anterior
        f.add(new JButton("Uno"), c);
        f.add(new JButton("Dos"), c);

        // REMAINDER: este es el ultimo de la fila (ocupa lo que quede)
        c.gridwidth = GridBagConstraints.REMAINDER;
        f.add(new JButton("Tres (fin de fila)"), c);

        // Nueva fila: un solo componente ocupando toda la fila
        c.gridwidth = GridBagConstraints.REMAINDER;
        f.add(new JButton("Fila completa"), c);

        // Otra fila con 2 componentes
        c.gridwidth = 1;
        f.add(new JButton("A"), c);
        c.gridwidth = GridBagConstraints.REMAINDER;
        f.add(new JButton("B (fin de fila)"), c);

        mostrar(f);
    }

    // ------------------------------------------------------------------
    // 9. Formulario completo con un metodo auxiliar que reduce el codigo
    // ------------------------------------------------------------------
    private static void ejemplo9Completo() {
        JFrame f = nuevaVentana("9. Formulario completo");

        // Fila 0
        agregar(f, new JLabel("Nombre:"), 0, 0, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.EAST);
        agregar(f, new JTextField(12), 1, 0, 1, 1, 1, 0,
                GridBagConstraints.HORIZONTAL, GridBagConstraints.WEST);
        agregar(f, new JLabel("Apellido:"), 2, 0, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.EAST);
        agregar(f, new JTextField(12), 3, 0, 1, 1, 1, 0,
                GridBagConstraints.HORIZONTAL, GridBagConstraints.WEST);

        // Fila 1
        agregar(f, new JLabel("Email:"), 0, 1, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.EAST);
        agregar(f, new JTextField(), 1, 1, 3, 1, 1, 0,
                GridBagConstraints.HORIZONTAL, GridBagConstraints.WEST);

        // Fila 2: area de texto que crece en ambas direcciones
        agregar(f, new JLabel("Comentarios:"), 0, 2, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.NORTHEAST);
        agregar(f, new JScrollPane(new JTextArea(5, 20)), 1, 2, 3, 1, 1, 1,
                GridBagConstraints.BOTH, GridBagConstraints.CENTER);

        // Fila 3: botones a la derecha
        agregar(f, new JButton("Cancelar"), 2, 3, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.EAST);
        agregar(f, new JButton("Enviar"), 3, 3, 1, 1, 0, 0,
                GridBagConstraints.NONE, GridBagConstraints.EAST);

        mostrar(f);
    }

    /** Metodo auxiliar: agrega un componente con todos los parametros habituales. */
    private static void agregar(Container cont, Component comp,
                                int x, int y, int w, int h,
                                double wx, double wy, int fill, int anchor) {
        GridBagConstraints c = new GridBagConstraints();
        c.gridx = x;
        c.gridy = y;
        c.gridwidth = w;
        c.gridheight = h;
        c.weightx = wx;
        c.weighty = wy;
        c.fill = fill;
        c.anchor = anchor;
        c.insets = new Insets(5, 5, 5, 5);
        cont.add(comp, c);
    }
}
