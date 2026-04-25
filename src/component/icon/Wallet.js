import * as React from 'react';
import Svg, {Defs, LinearGradient, Path, Rect, Stop} from 'react-native-svg';
import {accentBlueBase, accentBlueEnd, accentBlueStart} from '../common/LMStyle';


function Wallet(props) {
    const {focused} = props;
    let bg = "none";
    let stroke = "#bbbbbb";
    if(focused){
        bg = 'url(#walletGradient)';
        stroke = "white";
    }
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill={bg}
            stroke={stroke}
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="prefix__feather prefix__feather-credit-card"
            {...props}
        >
            <Defs>
                <LinearGradient id="walletGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor={accentBlueStart}/>
                    <Stop offset="70%" stopColor={accentBlueEnd}/>
                    <Stop offset="100%" stopColor={accentBlueBase}/>
                </LinearGradient>
            </Defs>
            <Rect x={1} y={4} width={22} height={16} rx={2} ry={2} />
            <Path d="M1 10h22" />
        </Svg>
    );
}

export default Wallet;
