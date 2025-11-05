// Mock react-native components for testing
jest.mock('react-native', () => ({
  TextInput: 'TextInput',
  View: 'View',
  Text: 'Text',
  TouchableOpacity: 'TouchableOpacity',
  StyleSheet: {
    create: styles => styles,
  },
  Dimensions: {
    get: () => ({ width: 375, height: 812 }),
  },
  Platform: {
    OS: 'ios',
  },
}));
