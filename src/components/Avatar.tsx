import React from 'react';
import {Image, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';

import AppText from './AppText';
import {colors} from '../theme';
import {initials} from '../utils/format';

interface AvatarProps {
  name: string;
  uri?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const Avatar = ({name, uri, size = 40, style}: AvatarProps) => {
  const shape = {width: size, height: size, borderRadius: size / 2};

  if (uri) {
    return (
      <View style={[shape, style]}>
        <Image
          source={{uri}}
          accessibilityLabel={name}
          style={[styles.image, shape]}
        />
      </View>
    );
  }

  return (
    <View
      accessible
      accessibilityLabel={name}
      style={[styles.fallback, shape, style]}>
      <AppText
        variant="label"
        color={colors.primary}
        style={{fontSize: size * 0.36, lineHeight: size * 0.5}}>
        {initials(name)}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.surfaceMuted,
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
});

export default Avatar;
