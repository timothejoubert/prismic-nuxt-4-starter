<script lang="ts" setup>
import { isFilled } from '@prismicio/client'
import { components } from '~/slices'
import type { ProjectPageDocument } from '~~/prismicio-types'
import { prismicRouteByName } from '~~/shared/prismic-schema'

const props = defineProps<{
    document: ProjectPageDocument
}>()

const project = computed(() => props.document.data)
const tags = computed(() => props.document.tags)

const IMAGE_SIZES = { xs: '100vw', lg: '80vw' }
</script>

<template>
    <article :class="$style.root">
        <h1>{{ project.title }}</h1>
        <VPrismicLink :to="prismicRouteByName.projects">
            {{ $t('project_page.back_to_listing') }}
        </VPrismicLink>
        <ul
            v-if="tags.length"
            :class="$style.tags"
        >
            <li
                v-for="tag in tags"
                :key="tag"
            >
                {{ tag }}
            </li>
        </ul>
        <VTime
            :date="project.creation_date"
            format="full"
        />
        <VText
            v-if="project.content"
            :content="project.content"
        />
        <VProjectDetails :data="project" />
        <VText
            v-if="project.credits"
            :content="project.credits"
        />
        <VPrismicVideo
            v-if="isFilled.embed(project.video)"
            :field="project.video"
            :poster="project.image"
            :sizes="IMAGE_SIZES"
        />
        <VPrismicImage
            v-else-if="project.image"
            :field="project.image"
            :sizes="IMAGE_SIZES"
        />
        <SliceZone
            v-if="project.slices.length"
            :slices="project.slices"
            :components="components"
        />
    </article>
</template>

<style lang="scss" module>
.root {
    position: relative;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    padding: initial;
    margin: initial;
    gap: 6px;
    list-style: none;
}
</style>
