<script lang="ts" setup>
import type { ProjectPageDocument } from '~~/prismicio-types'
import { getFilledLinkToWeb } from '~/utils/prismic/field'

const props = defineProps<{
    data: ProjectPageDocument['data']
}>()

const { t } = useI18n()

const details = computed(() => [
    { id: 'client', values: [{ name: props.data.client }] },
    { id: 'agency', values: props.data.agencies?.map(({ name, link }) => ({ name, link: getFilledLinkToWeb(link) })) ?? [] },
    { id: 'location', values: [{ name: props.data.location }] },
    { id: 'role', values: [{ name: props.data.role }] },
]
    .map(({ id, values }) => ({ id, values: values.filter(({ name }) => name) }))
    .filter(({ values }) => values.length))
</script>

<template>
    <dl
        v-if="details.length"
        :class="$style.root"
    >
        <div
            v-for="{ id, values } in details"
            :key="id"
        >
            <dt>{{ t(`project_details.${id}`) }}</dt>
            <dd
                v-for="(value, index) in values"
                :key="index"
                :class="$style.value"
            >
                <VPrismicLink
                    v-if="'link' in value && value.link"
                    :to="value.link"
                >
                    {{ value.name }}
                </VPrismicLink>
                <template v-else>
                    {{ value.name }}
                </template>
            </dd>
        </div>
    </dl>
</template>

<style lang="scss" module>
.root {
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    gap: 16px 40px;
}

.value {
    margin: 4px 0 0;
}
</style>
