<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'
import { getSchemaOrgProjectListId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

const page = await useFetchPage(prismicDocumentType.PROJECT_LISTING_PAGE)
const projectListId = getSchemaOrgProjectListId(ensureProtocol(useRuntimeConfig().public.site.url))
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage', mainEntityId: projectListId }"
    >
        <VProjectListingPage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
