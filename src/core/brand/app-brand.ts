import { applicationId } from 'expo-application';
import { channel } from 'expo-updates';
import { BRAND } from './index';

export const isGeneralApp = applicationId === 'me.ayhamashram.institute.parents' || channel === 'institutes';

export const appBrand = isGeneralApp
  ? { name: 'تطبيق الأهل والطلاب', logoLabel: 'شعار تطبيق الأهل والطلاب', ink: '#131D20' }
  : BRAND;

export const generalPalette = { primaryColor: '#103B46', secondaryColor: '#139789' };
