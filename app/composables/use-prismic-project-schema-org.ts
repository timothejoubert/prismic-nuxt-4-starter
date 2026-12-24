import { isFilled, type EmbedField, type OEmbedExtra, type VideoOEmbed } from '@prismicio/client'
import { joinURL } from 'ufo'
import type { ProjectPageDocument } from '~~/prismicio-types'
import { getRoutePath } from '~~/shared/prismic-schema'
import { getPrismicMetaSource } from '#shared/prismic-meta'
import { getEmbedIframeUrl } from '~/utils/media/embed'
import { getVideoUploadDate } from '~/utils/media/upload-date'
import { getFilledLinkToWeb } from '~/utils/prismic/field'
import { getSchemaOrgIdentityId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

/** schema.org `CreativeWork` of a project, with its video and its breadcrumb. */
export function usePrismicProjectSchemaOrg(document: ProjectPageDocument | null | undefined) {
    if (!document) return

    const { t } = useI18n()
    const { data, tags } = document
    const siteUrl = ensureProtocol(useRuntimeConfig().public.site.url)
    const canonicalUrl = joinURL(siteUrl, useRoute().path)
    const { description } = getPrismicMetaSource(document)
    const name = data.title || document.uid
    const agencies = data.agencies?.filter(agency => agency.name) ?? []
    const video = data.video as EmbedField<VideoOEmbed & OEmbedExtra>

    useSchemaOrg([
        {
            '@type': 'CreativeWork',
            'name': name,
            'description': description,
            'image': isFilled.image(data.image) ? data.image.url : undefined,
            'dateCreated': data.creation_date || undefined,
            'url': canonicalUrl,
            // nuxt-schema-org doesn't resolve the short `#identity` inside a type it has no definer for
            'creator': { '@id': getSchemaOrgIdentityId(siteUrl) },
            'funder': data.client ? { '@type': 'Organization', 'name': data.client } : undefined,
            'producer': agencies.length
                ? agencies.map(agency => ({ '@type': 'Organization', 'name': agency.name, 'url': getFilledLinkToWeb(agency.link)?.url }))
                : undefined,
            'locationCreated': data.location ? { '@type': 'Place', 'name': data.location } : undefined,
            'keywords': tags.length ? tags.join(', ') : undefined,
            'video': isFilled.embed(video) && video.type === 'video'
                ? defineVideo({
                    name: video.title || name,
                    description,
                    thumbnailUrl: video.thumbnail_url || undefined,
                    uploadDate: getVideoUploadDate(data.video_upload_date, video.upload_date),
                    embedUrl: getEmbedIframeUrl(video.embed_url),
                })
                : undefined,
        },
        defineBreadcrumb({
            itemListElement: [
                { name: t('project_page.listing'), item: getRoutePath('projects') },
                { name, item: canonicalUrl },
            ],
        }),
    ])
}
