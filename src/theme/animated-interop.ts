import { cssInterop } from 'nativewind';
import Animated from 'react-native-reanimated';

/**
 * NativeWind only understands `className` on components it knows about. Reanimated's
 * animated views are not among them, so every class on one was silently dropped — the
 * undo toast lost its dark pill, its rounded corners and its absolute positioning, and
 * rendered as pale text spilling off the left edge.
 *
 * Registering the interop here, once, fixes it for every animated view in the app
 * rather than leaving each one to remember to use inline styles.
 */
cssInterop(Animated.View, { className: 'style' });
cssInterop(Animated.Text, { className: 'style' });
cssInterop(Animated.ScrollView, { className: { target: 'style' } });
