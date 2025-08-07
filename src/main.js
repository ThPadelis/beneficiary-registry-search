import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import Aura from '@primeuix/themes/aura';
import { createPinia } from 'pinia';
import { createPersistedState } from 'pinia-plugin-persistedstate';
import PrimeVue from 'primevue/config';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import { createGtag } from 'vue-gtag';

const gtag = createGtag({
    tagId: 'G-34Z3JR8JZ0',
    initMode: 'manual'
});

import '@/assets/styles.scss';
import { definePreset } from '@primeuix/themes';

const BRSTheme = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#EAEAEA',
            100: '#D1D2D2',
            200: '#A9AABA',
            300: '#828383',
            400: '#5C5D5D',
            500: '#3B3C3C',
            600: '#2B2C2C',
            700: '#1F2020',
            800: '#131313',
            900: '#0A0A0A',
            950: '#050505'
        }
    }
});

const app = createApp(App);

const pinia = createPinia();
pinia.use(
    createPersistedState({
        storage: localStorage,
        key: (id) => `__persisted__beneficiaries__${id}`,
        debug: import.meta.env.MODE === 'development'
    })
);

app.use(pinia);
app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: BRSTheme,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});
app.use(ToastService);
app.use(ConfirmationService);
app.use(gtag);

app.mount('#app');
