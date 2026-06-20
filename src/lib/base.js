import pkg from '../../package.json';

export const APP_BASE_URL = import.meta.env.PROD
  ? import.meta.env.BASE_URL + pkg.config.distDir + '/'
  : import.meta.env.BASE_URL;
