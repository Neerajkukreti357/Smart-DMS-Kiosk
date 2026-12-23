import React from 'react';
import {View} from 'react-native';

const Spacer = ({height = 10, width = '100%', background, flex}) => {
  return (
    <View
      style={{
        height: height,
        width: width,
        backgroundColor: background,
        flex: flex,
      }}
    />
  );
};

export default Spacer;
