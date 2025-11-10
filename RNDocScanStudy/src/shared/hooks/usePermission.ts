import { Platform } from 'react-native';
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions';

export async function ensureCameraPermission() {
  if (Platform.OS === 'ios') {
    const r = await request(PERMISSIONS.IOS.CAMERA);
    return r === RESULTS.GRANTED;
  }
  const r = await request(PERMISSIONS.ANDROID.CAMERA);
  return r === RESULTS.GRANTED;
}