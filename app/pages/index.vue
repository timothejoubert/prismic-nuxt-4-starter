<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.HOME_PAGE)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage' }"
    >
        <VHomePage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
