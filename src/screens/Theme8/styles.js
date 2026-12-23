import {StyleSheet} from 'react-native';
import {colors} from '../../themes/colors';
import {fontFamily} from '../../assets/fontFamily';
import fontSizes from '../../themes/fontSizes';
import {width} from '../../themes/spacing';

export const styles = StyleSheet.create({
  text: {
    fontSize: fontSizes.f12,
    fontFamily: fontFamily.regular,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 15,
  },
  button: {
    height: width * 0.055,
    width: width * 0.18,
  },
  title: {
    fontSize: 15,
  },
  render: {
    width: width * 0.2,
  },
  buyButtonStyle: {
    height: width * 0.022,
    width: width * 0.048,
    borderRadius: 3,
  },
  arrow: {
    height: 20,
    width: 20,
  },
});
