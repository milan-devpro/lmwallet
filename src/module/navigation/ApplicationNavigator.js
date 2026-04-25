import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {Image, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import {UserAction} from '../../persistent/user/UserAction';
import {CurrencyAction} from '../../persistent/currency/CurrencyAction';
import {NetworkAction} from '../../persistent/network/NetworkAction';
import {LanguageAction} from '../../persistent/language/LanguageAction';
import DrawerNavigator from './DrawerNavigator';
import AuthStackNavigator from './AuthStackNavigator';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function ApplicationNavigator() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  const {passwordConfirmed} = useSelector(state => state.UserReducer);
  const {language} = useSelector(state => state.LanguageReducer);

  useEffect(() => {
    const initApp = async () => {
      try {
        await dispatch(UserAction.rememberMe());
        dispatch(CurrencyAction.getCurrency());
        dispatch(NetworkAction.list());
        dispatch(LanguageAction.set());

        await sleep(2000); // splash delay
        setLoading(false);
      } catch (error) {
        console.log('Init error:', error);
        setLoading(false);
      }
    };

    initApp();
  }, [dispatch]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#000000',
        }}>
        <Image
          source={require('../../../assets/danwallet-logo.png')}
          style={{width: 200, height: 150}}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <View style={{flex: 1, backgroundColor: '#000000'}}>
        {passwordConfirmed ? (
          <DrawerNavigator lang={language} />
        ) : (
          <AuthStackNavigator lang={language} />
        )}
      </View>
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
z;
