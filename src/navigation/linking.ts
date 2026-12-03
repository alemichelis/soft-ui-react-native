import {LinkingOptions} from '@react-navigation/native';

/** URL paths for the web build and for deep links on devices. */
const linking: LinkingOptions = {
  prefixes: [],
  config: {
    screens: {
      Tabs: {
        screens: {
          Explore: '',
          Guides: 'guias',
          Favorites: 'favoritos',
          Profile: 'perfil',
        },
      },
      Destination: 'destino/:id',
      Guide: 'guia/:id',
      Auth: 'ingresar',
    },
  },
};

export default linking;
