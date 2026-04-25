import React from 'react';
import {Provider} from 'react-redux';
import {enableScreens} from 'react-native-screens';
import {LogBox, StatusBar, Text, TextInput} from 'react-native';
import LMLoading from './src/component/common/LMLoading';
import LMAlert from './src/component/common/LMAlert';
import RootStore from './src/module/redux/RootStore';
import LMSelect from './src/component/common/LMSelect';
import ApplicationNavigator from "./src/module/navigation/ApplicationNavigator";

enableScreens();
LogBox.ignoreLogs(['Warning: Cannot']);
LogBox.ignoreLogs(['component']);
LogBox.ignoreLogs(['Clipboard']);
LogBox.ignoreLogs(['RCTUI']);
LogBox.ignoreLogs(['[auth/p']);
LogBox.ignoreLogs(['[User cancelled the login process']);
LogBox.ignoreLogs(['Require cycles are allowed']);
LogBox.ignoreLogs(['Setting a timer for a long']);

if (!Text.defaultProps) {
    Text.defaultProps = {};
}
Text.defaultProps.style = [Text.defaultProps.style, {color: '#FFFFFF'}];

if (!TextInput.defaultProps) {
    TextInput.defaultProps = {};
}
TextInput.defaultProps.placeholderTextColor = '#6f6f6f';
TextInput.defaultProps.selectionColor = '#63B3ED';

export default function App() {
    return (
        <Provider store={RootStore}>
            <StatusBar hidden={false} backgroundColor={'#000000'} barStyle={'light-content'}/>
            <ApplicationNavigator/>
            <LMLoading ref={(ref) => LMLoading.setRef(ref)}/>
            <LMSelect ref={(ref) => LMSelect.setRef(ref)}/>
            <LMAlert ref={(ref) => LMAlert.setRef(ref)}/>
        </Provider>
    );
};
