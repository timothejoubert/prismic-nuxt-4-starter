<script lang="ts" setup>
const { locale } = useI18n()

// Also for the pages without a document (preview, error): `usePageMeta` only covers the others
useHead({ htmlAttrs: { lang: locale } })
useRouteTitleFocus()

// shortcut: NuxtLoadingIndicator sometimes never finishes (nuxt/nuxt#25840), drop once that issue is closed
const loadingIndicator = useLoadingIndicator()
useNuxtApp().hook('page:finish', () => loadingIndicator.finish())
</script>

<template>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator color="var(--theme-color-primary)" />
    <VSkipLink />
    <header role="banner">
        <VNav />
    </header>
    <NuxtPage />
    <VFooter />
    <DevOnly>
        <VGridVisualizer />
    </DevOnly>
</template>
