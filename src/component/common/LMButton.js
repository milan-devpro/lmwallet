import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import LMGradientView from './LMGradientView';

export default function LMButton({...rest}) {
    const {label, labelStyle, style, disableGradient, ...props} = {...rest};
    return (
        <TouchableOpacity {...props} style={[styles.container, style]}>
            {
                disableGradient ? (
                    <Text style={[styles.label, labelStyle]}>{label}</Text>
                ) : (
                    <LMGradientView style={styles.gradient}>
                        <Text style={[styles.label, labelStyle]}>{label}</Text>
                    </LMGradientView>
                )
            }
        </TouchableOpacity>

    );
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 60,
        justifyContent: 'center',
        alignItems : 'center',
        borderRadius : 5,
        overflow: 'hidden',
    },
    label : {
        color : 'white',
        fontSize : 16,
        lineHeight : 22,
        fontWeight : '600',
    },
    gradient : {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems : 'center',
        borderRadius : 5,
    },
});
