<script lang="ts" setup>
import { joinURL } from 'ufo'
import { components } from '~/slices'
import type { ProjectListingPageDocument } from '~~/prismicio-types'
import { getRoutePath } from '~~/shared/prismic-schema'
import { getSchemaOrgProjectListId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

const props = defineProps<{
    document: ProjectListingPageDocument
}>()

const page = computed(() => props.document.data)
const { data: projects } = await usePrismicFetchProjects()

const siteUrl = ensureProtocol(useRuntimeConfig().public.site.url)

useSchemaOrg([{
    '@type': 'ItemList',
    '@id': getSchemaOrgProjectListId(siteUrl),
    'itemListElement': projects.value?.map(({ uid, data }, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': data.title || uid,
        'url': joinURL(siteUrl, getRoutePath('project', { uid })),
    })),
}])
</script>

<template>
    <VPageHeader
        :title="page.title"
        :content="page.content"
    />
    <ul
        v-if="projects?.length"
        class="grid"
        :class="$style.root"
    >
        <li
            v-for="project in projects"
            :key="project.uid"
            :class="$style.item"
        >
            <VProjectCard :project="project" />
        </li>
    </ul>
    <SliceZone
        v-if="document.data.slices.length"
        :slices="document.data.slices"
        :components="components"
    />
</template>

<style lang="scss" module>
.root {
    position: relative;
    margin-block: initial;
    padding-inline: initial;
}

.item {
    grid-column: 1 / -1;
    list-style: none;

    @include media('>=md') {
        grid-column: auto / span 4;
    }

    @include media('>=lg') {
        grid-column: auto / span 6;
    }
}
</style>
