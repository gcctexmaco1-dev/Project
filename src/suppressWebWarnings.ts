import { Platform } from 'react-native';

const ignoredWebWarnings = [
  'useNativeDriver is not supported because the native animated module is missing',
  'props.pointerEvents is deprecated',
  'Cannot record a touch end without a touch start',
];

// React Native Paper and Edge can emit these browser-only fallback warnings even
// though the application continues with supported JavaScript animations. Filter
// only these known messages; all other warnings and errors remain visible.
if (Platform.OS === 'web') {
  const originalWarn = console.warn.bind(console);

  console.warn = (...args: any[]) => {
    const message = args.map(String).join(' ');
    if (ignoredWebWarnings.some((warning) => message.includes(warning))) {
      return;
    }

    originalWarn(...args);
  };
}
