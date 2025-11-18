import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity} from 'react-native';

import Flex1 from './Components/Flex1';
import Flex2 from './Components/Flex2';
import Flex3 from './Components/Flex3';
import Flex4 from './Components/Flex4';
import Flex5 from './Components/Flex5';
import Flex6 from './Components/Flex6';
import Flex7 from './Components/Flex7';
import Flex8 from './Components/Flex8';
import Flex9 from './Components/Flex9';
import Flex10 from './Components/Flex10';
import Flex11 from './Components/Flex11';
import Flex12 from './Components/Flex12';

export default function App() {
  return (
   <ScrollView>
    <View style={(styles.container, {height: 1000})}>
      <Flex1 />
    </View>

    <View>
      <Flex2 />
    </View>

    <View>
      <Flex3 />
    </View>

    <View>
      <Flex4 />
    </View>

    <View>
      <Flex5 />
    </View>

    <View>
      <Flex6 />
    </View>

    <View>
      <Flex7 />
    </View>

    <View>
      <Flex8 />
    </View>

    <View>
      <Flex9 />
    </View>

    <View>
      <Flex10 />
    </View>

    <View>
      <Flex11 />
    </View>

    <View>
      <Flex12 />
    </View>
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
