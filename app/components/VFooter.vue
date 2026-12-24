<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'
import { getFilledLinkToWeb } from '~/utils/prismic/field'
import { SKIP_LINKS } from '~/constants/skip-links'

const { data: settings } = await usePrismicFetchDocument(prismicDocumentType.SETTINGS)
const creators = computed(() => (settings.value?.data?.creators ?? [])
    .filter(({ name }) => name)
    .map(({ name, link }) => ({ name, link: getFilledLinkToWeb(link) })))
</script>

<template>
    <footer
        :id="SKIP_LINKS.footer.elementId"
        role="contentinfo"
        :class="$style.root"
        class="grid-container"
    >
        <p :class="$style.year">
            © {{ new Date().getFullYear() }}
        </p>
        <p
            v-if="creators.length"
            :class="$style.creators"
        >
            {{ $t('footer.creators') }}
            <template
                v-for="({ name, link }, index) in creators"
                :key="index"
            >
                {{ index ? ',' : '' }}
                <VPrismicLink
                    v-if="link"
                    :to="link"
                >
                    {{ name }}
                </VPrismicLink>
                <template v-else>
                    {{ name }}
                </template>
            </template>
        </p>
    </footer>
</template>

<style lang="scss" module>
.root {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-block: 42px 24px;
}

.year {
    display: inline-block;
    margin: 0;
}

.creators {
    margin: 0;
}
</style>
