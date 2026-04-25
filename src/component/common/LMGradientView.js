import React from 'react';
import {StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
    accentBlueBase,
    accentGradientColors,
    accentGradientEnd,
    accentGradientStart,
} from './LMStyle';

export default function LMGradientView({...rest}) {
    const {children, colors, start, end, style} = {...rest};
    return (
        <LinearGradient
            {...rest}
            colors={colors || accentGradientColors}
            start={start || accentGradientStart}
            end={end || accentGradientEnd}
            style={[styles.container, style]}
        >
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: accentBlueBase,
    },
});
