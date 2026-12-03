package Model;
import java.awt.Color;

public class Palette {

    private Color[] palette = new Color[256];

    public Palette() {
        TargetColor[] targets = {
            new TargetColor(0,   Color.BLACK),
            new TargetColor(64,  Color.RED),
            new TargetColor(128, Color.ORANGE),
            new TargetColor(192, Color.YELLOW),
            new TargetColor(255, Color.WHITE)
        };

        for (int i = 0; i < targets.length - 1; i++) {
            interpolateColors(targets[i], targets[i + 1]);
        }
    }

    private void interpolateColors(TargetColor tgIni, TargetColor tgEnd) {
        float rIni, gIni, bIni, aIni;
        float rInc, gInc, bInc, aInc;
        float steps, actualStep;

        steps = tgEnd.getTemperature() - tgIni.getTemperature();

        rIni = tgIni.getR();
        gIni = tgIni.getG();
        bIni = tgIni.getB();
        aIni = tgIni.getA();

        rInc = (tgEnd.getR() - rIni) / steps;
        gInc = (tgEnd.getG() - gIni) / steps;
        bInc = (tgEnd.getB() - bIni) / steps;
        aInc = (tgEnd.getA() - aIni) / steps;

        palette[tgIni.getTemperature()] = tgIni.getColor();
        palette[tgEnd.getTemperature()] = tgEnd.getColor();

        actualStep = 0;
        for (int pos = tgIni.getTemperature() + 1; pos < tgEnd.getTemperature(); pos++) {
            actualStep++;
            palette[pos] = new Color(
                    (int) (rIni + rInc * actualStep),
                    (int) (gIni + gInc * actualStep),
                    (int) (bIni + bInc * actualStep),
                    (int) (aIni + aInc * actualStep));
        }
    }

    public Color getColor(int index) {
        return palette[index];
    }
}