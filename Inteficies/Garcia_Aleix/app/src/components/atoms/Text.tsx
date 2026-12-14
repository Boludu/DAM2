// Atom: text with the Material 3 type scale. No data, no routes.
import { Text as RNText, TextProps } from 'react-native';
import { colors, typography, TypographyVariant } from '../../theme';

type Props = TextProps & {
  variant?: TypographyVariant;
  color?: string;
};

export function Text({ variant = 'body-md', color = colors.onSurface, style, ...rest }: Props) {
  return <RNText style={[typography[variant], { color }, style]} {...rest} />;
}
