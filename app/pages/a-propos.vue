<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'
import { getSchemaOrgIdentityId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

const page = await useFetchPage(prismicDocumentType.ABOUT_PAGE)
const identityId = getSchemaOrgIdentityId(ensureProtocol(useRuntimeConfig().public.site.url))
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'AboutPage', mainEntityId: identityId }"
    >
        <VAboutPage
            v-if="page.document"
            :document="page.document"
        />
    </VPageWrapper>
</template>
