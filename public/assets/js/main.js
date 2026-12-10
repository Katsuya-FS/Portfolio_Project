import { InitializeTheme } from './theme.js?v=5';
import { InitializeNavigation } from './navigation.js?v=7';

InitializeTheme();
InitializeNavigation();
document.documentElement.classList.add('js-ready');
