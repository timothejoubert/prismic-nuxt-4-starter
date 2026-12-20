<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.ABOUT_PAGE)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'AboutPage' }"
    >
        <VAboutPage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
