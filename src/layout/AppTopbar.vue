<script setup>
import { useLayout } from '@/layout/composables/layout';

const { toggleMenu, toggleDarkMode, isDarkTheme } = useLayout();

const socials = [
    {
        label: 'Github',
        icon: 'pi pi-github',
        url: 'https://github.com/thpadelis'
    },
    {
        label: 'LinkedIn',
        icon: 'pi pi-linkedin',
        url: 'https://www.linkedin.com/in/pantelis-theodosiou/'
    }
];
</script>

<template>
    <div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            <button class="layout-menu-button layout-topbar-action" @click="toggleMenu">
                <i class="pi pi-bars"></i>
            </button>
            <router-link to="/" class="layout-topbar-logo">
                <span>Beneficiary Registry Search</span>
            </router-link>
        </div>

        <div class="layout-topbar-actions">
            <div class="layout-config-menu">
                <button type="button" class="layout-topbar-action" @click="toggleDarkMode">
                    <i :class="['pi', { 'pi-moon': isDarkTheme, 'pi-sun': !isDarkTheme }]"></i>
                </button>
            </div>

            <button
                class="layout-topbar-menu-button layout-topbar-action"
                v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveToClass: 'hidden', leaveActiveClass: 'animate-fadeout', hideOnOutsideClick: true }"
            >
                <i class="pi pi-ellipsis-v"></i>
            </button>

            <div class="layout-topbar-menu hidden lg:block">
                <div class="layout-topbar-menu-content">
                    <template v-for="social in socials" :key="social.label">
                        <Button plain text class="layout-topbar-action" as="a" :href="social.url" target="_blank" rel="noopener">
                            <i :class="['pi', social.icon]"></i>
                            <span>{{ social.label }}</span>
                        </Button>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>
