import * as React from 'react';
import Svg, {Circle, Defs, LinearGradient, Path, Stop} from 'react-native-svg';
import {accentBlueBase, accentBlueEnd, accentBlueStart} from '../common/LMStyle';


function Contact(props) {
    const {focused} = props;
    let bg = 'none';
    let stroke = "#bbbbbb";
    if(focused){
        bg = 'url(#contactGradient)';
        stroke = 'url(#contactGradient)';
    }
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill={bg}
            stroke={stroke}
            strokeWidth={0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="prefix__feather prefix__feather-user-plus"
            {...props}
        >
            <Defs>
                <LinearGradient id="contactGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor={accentBlueStart}/>
                    <Stop offset="70%" stopColor={accentBlueEnd}/>
                    <Stop offset="100%" stopColor={accentBlueBase}/>
                </LinearGradient>
            </Defs>
            <Path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
            <Circle cx={8.5} cy={7} r={4} />
            <Path d="M20 8v6M23 11h-6" />
        </Svg>
    );
}

export default Contact;
