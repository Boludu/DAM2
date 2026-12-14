import { useId } from 'react';
import { StyleSheet, View, type TextInputInstance, type TextInputProps } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';
import { InlineErrorText } from '../atoms/InlineErrorText';
import { TextInputControl } from '../atoms/TextInputControl';

type Props = Omit<TextInputProps, 'value' | 'onChangeText'> & {
  label: string;
  value: string;
  onChangeText?: (value: string) => void;
  error?: string;
  helperText?: string;
  inputRef?: React.Ref<TextInputInstance>;
};

export function FormField({ label, value, onChangeText, error, helperText, inputRef, ...inputProps }: Props) {
  const id = useId();
  return (
    <View style={styles.container}>
      <AppText variant="labelLarge" color={colors.onSurfaceVariant}>{label}</AppText>
      <TextInputControl
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        invalid={Boolean(error)}
        accessibilityLabel={label}
        accessibilityHint={error ?? helperText}
        accessibilityLabelledBy={undefined}
        {...inputProps}
        nativeID={id}
      />
      {error ? <InlineErrorText message={error} /> : helperText ? <AppText variant="bodySmall" color={colors.onSurfaceVariant} style={styles.helper}>{helperText}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.xs }, helper: { marginTop: spacing.xs } });
