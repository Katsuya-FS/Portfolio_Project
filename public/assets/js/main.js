import { InitializeTheme } from './theme.js?v=4';
import { InitializeNavigation } from './navigation.js?v=4';

InitializeTheme();
InitializeNavigation();
document.documentElement.classList.add('js-ready');
