// Organism: vertical list of ListItem with a Divider between rows. Generic: receives its items.
import { Fragment, ReactNode } from 'react';
import { View } from 'react-native';
import { Divider } from '../atoms/Divider';
import { ListItem } from '../molecules/ListItem';

type Item = {
  id: string;
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  onPress?: () => void;
};

type Props = { items: Item[] };

export function ItemList({ items }: Props) {
  return (
    <View>
      {items.map((item, index) => (
        <Fragment key={item.id}>
          {index > 0 ? <Divider /> : null}
          <ListItem title={item.title} subtitle={item.subtitle} trailing={item.trailing} onPress={item.onPress} />
        </Fragment>
      ))}
    </View>
  );
}
