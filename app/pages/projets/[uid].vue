<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.PROJECT_PAGE)

usePrismicProjectSchemaOrg(page.document)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'ItemPage' }"
    >
        <VProjectPage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
