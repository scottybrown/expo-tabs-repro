import { Link } from 'expo-router'
import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import {useUnsavedChangesWarning} from '@/components/hook'

export default function TabOneScreen() {
  useUnsavedChangesWarning({hasUnsavedChanges:true})
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Some Page</Text>
      <Link href="/two" style={{color: 'blue' }}>Navigate to two</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
