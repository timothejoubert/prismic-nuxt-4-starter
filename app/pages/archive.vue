<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.ARCHIVE_PAGE)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage' }"
    >
        <VArchivePage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
