import { isFilled } from '@prismicio/client'
import { getFilledLinkToWeb } from '~/utils/prismic/field'
import { getSchemaOrgIdentityId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'
import { prismicDocumentType } from '~~/shared/prismic-schema'

/** Declares on every page who the site presents, and the site itself, from the `settings` document. */
export default defineNuxtPlugin(async () => {
    const { data: settings } = await usePrismicFetchDocument(prismicDocumentType.SETTINGS)
    const data = settings.value?.data
    const { site } = useRuntimeConfig().public

    const image = isFilled.image(data?.owner_image) ? data.owner_image.url : undefined
    const owner = {
        name: data?.owner_name || site.name,
        description: data?.owner_description || undefined,
        address: data?.owner_city
            ? {
                '@type': 'PostalAddress' as const,
                'addressLocality': data.owner_city,
                'addressCountry': data.owner_country || undefined,
            }
            : undefined,
        knowsAbout: data?.owner_skills?.map(({ name }) => name).filter(name => !!name) as string[] | undefined,
        url: ensureProtocol(site.url),
        email: data?.email || undefined,
        sameAs: data?.socials?.map(({ external_url }) => external_url).filter(url => !!url) as string[] | undefined,
    }

    useSchemaOrg([
        data?.owner_type === 'Organisation'
            ? defineOrganization({ ...owner, logo: image })
            : definePerson({ ...owner, image, jobTitle: data?.owner_job_title || undefined }),
        defineWebSite({
            name: site.name || undefined,
            description: data?.site_description || undefined,
            // Who made the site, not its content. Same `@id` as the Person node of their own site
            creator: data?.creators?.filter(({ name }) => name).map(({ name, job_title, link }) => {
                const url = getFilledLinkToWeb(link)?.url

                return {
                    '@type': 'Person' as const,
                    '@id': url ? getSchemaOrgIdentityId(url) : undefined,
                    'name': name!,
                    'jobTitle': job_title || undefined,
                    url,
                }
            }),
        }),
    ])
})
