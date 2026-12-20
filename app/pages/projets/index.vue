<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.PROJECT_LISTING_PAGE)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage' }"
    >
        <VProjectListingPage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
