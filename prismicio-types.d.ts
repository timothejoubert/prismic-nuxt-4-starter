import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type AboutPageDocumentDataSlicesSlice = ContactSliceSlice | SimpleTextSliceSlice

/**
 * Content for À propos documents
 */
interface AboutPageDocumentData {
	/**
	 * Titre field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre principal de la page
	 * - **API ID Path**: about_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Introduction field in *À propos*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Affichée sous le titre
	 * - **API ID Path**: about_page.content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *À propos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.image
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;/**
	 * Slice Zone field in *À propos*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<AboutPageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet, suivi du nom du site. 45 caractères max
	 * - **API ID Path**: about_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *À propos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: about_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *À propos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page, sinon celle du site
	 * - **API ID Path**: about_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * À propos document from Prismic
 *
 * - **API ID**: `about_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AboutPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<AboutPageDocumentData>, "about_page", Lang>;

type ArchivePageDocumentDataSlicesSlice = ContactSliceSlice | SimpleTextSliceSlice

/**
 * Content for Archives documents
 */
interface ArchivePageDocumentData {
	/**
	 * Titre field in *Archives*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre principal de la page
	 * - **API ID Path**: archive_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Introduction field in *Archives*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Affichée sous le titre
	 * - **API ID Path**: archive_page.content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Archives*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.image
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;/**
	 * Slice Zone field in *Archives*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ArchivePageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Archives*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet, suivi du nom du site. 45 caractères max
	 * - **API ID Path**: archive_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Archives*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: archive_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Archives*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page, sinon celle du site
	 * - **API ID Path**: archive_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Archives document from Prismic
 *
 * - **API ID**: `archive_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArchivePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ArchivePageDocumentData>, "archive_page", Lang>;

/**
 * Item in *Accueil → Médias*
 */
export interface HomePageDocumentDataMediaItem {
	/**
	 * Image field in *Accueil → Médias*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.media[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Vidéo field in *Accueil → Médias*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: Lien YouTube ou Vimeo
	 * - **API ID Path**: home_page.media[].video_embed
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video_embed: prismic.EmbedField
}

type HomePageDocumentDataSlicesSlice = AllFieldsTestSlice | SimpleTextSliceSlice | MediaSliceSlice | ProjectFeedSliceSlice | ContactSliceSlice

/**
 * Content for Accueil documents
 */
interface HomePageDocumentData {
	/**
	 * Titre field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre principal de la page
	 * - **API ID Path**: home_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Introduction field in *Accueil*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Affichée sous le titre
	 * - **API ID Path**: home_page.content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Médias field in *Accueil*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.media[]
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	media: prismic.GroupField<Simplify<HomePageDocumentDataMediaItem>>;/**
	 * Slice Zone field in *Accueil*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet, suivi du nom du site. 45 caractères max
	 * - **API ID Path**: home_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Accueil*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: home_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Accueil*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page, sinon celle du site
	 * - **API ID Path**: home_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Accueil document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

/**
 * Content for Menu documents
 */
interface MenuDocumentData {
	/**
	 * Titre field in *Menu*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Pour s'y retrouver dans Prismic, pas affiché
	 * - **API ID Path**: menu.title
	 * - **Tab**: Menu
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Liens field in *Menu*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links
	 * - **Tab**: Menu
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Menu document from Prismic
 *
 * - **API ID**: `menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MenuDocumentData>, "menu", Lang>;

type ProjectListingPageDocumentDataSlicesSlice = SimpleTextSliceSlice | ContactSliceSlice

/**
 * Content for Liste des projets documents
 */
interface ProjectListingPageDocumentData {
	/**
	 * Titre field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Titre principal de la page
	 * - **API ID Path**: project_listing_page.title
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Introduction field in *Liste des projets*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Affichée sous le titre
	 * - **API ID Path**: project_listing_page.content
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Liste des projets*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.image
	 * - **Tab**: En-tête
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;/**
	 * Slice Zone field in *Liste des projets*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.slices[]
	 * - **Tab**: Sections
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectListingPageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet, suivi du nom du site. 45 caractères max
	 * - **API ID Path**: project_listing_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Liste des projets*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: project_listing_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Liste des projets*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page, sinon celle du site
	 * - **API ID Path**: project_listing_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Liste des projets document from Prismic
 *
 * - **API ID**: `project_listing_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectListingPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ProjectListingPageDocumentData>, "project_listing_page", Lang>;

type ProjectPageDocumentDataSlicesSlice = MediaSliceSlice | SimpleTextSliceSlice | AllFieldsTestSlice

/**
 * Item in *Projet → Agences*
 */
export interface ProjectPageDocumentDataAgenciesItem {
	/**
	 * Nom field in *Projet → Agences*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une ligne par agence
	 * - **API ID Path**: project_page.agencies[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Site de l'agence field in *Projet → Agences*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.agencies[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Projet documents
 */
interface ProjectPageDocumentData {
	/**
	 * Titre field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.title
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.content
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image principale field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Vignette du projet et image avant la vidéo
	 * - **API ID Path**: project_page.image
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Liens field in *Projet*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.links
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Primary" | "Secondary">>;
	
	/**
	 * Slice Zone field in *Projet*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.slices[]
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectPageDocumentDataSlicesSlice>;/**
	 * Vidéo principale field in *Projet*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: Lien YouTube ou Vimeo. Remplace l'image en haut de la page
	 * - **API ID Path**: project_page.video
	 * - **Tab**: Vidéo
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField
	
	/**
	 * Mise en ligne de la vidéo field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Date affichée sur YouTube ou Vimeo, demandée par Google
	 * - **API ID Path**: project_page.video_upload_date
	 * - **Tab**: Vidéo
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	video_upload_date: prismic.DateField;/**
	 * Date de réalisation field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.creation_date
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	creation_date: prismic.DateField;
	
	/**
	 * Client field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.client
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	client: prismic.KeyTextField;
	
	/**
	 * Agences field in *Projet*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.agencies[]
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	agencies: prismic.GroupField<Simplify<ProjectPageDocumentDataAgenciesItem>>;
	
	/**
	 * Lieu field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Où le projet a été montré ou installé
	 * - **API ID Path**: project_page.location
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Rôle field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Design et développement
	 * - **API ID Path**: project_page.role
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Autres crédits field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.credits
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	credits: prismic.RichTextField;/**
	 * Date de publication field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Classe les projets, du plus récent au plus ancien
	 * - **API ID Path**: project_page.publication_date
	 * - **Tab**: Publication
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publication_date: prismic.DateField;
	
	/**
	 * Archivé field in *Projet*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: project_page.archived
	 * - **Tab**: Publication
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	archived: prismic.BooleanField;/**
	 * Titre Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet, suivi du nom du site. 45 caractères max
	 * - **API ID Path**: project_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: project_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page, sinon celle du site
	 * - **API ID Path**: project_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Projet document from Prismic
 *
 * - **API ID**: `project_page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ProjectPageDocumentData>, "project_page", Lang>;

/**
 * Item in *Réglages du site → Compétences*
 */
export interface SettingsDocumentDataOwnerSkillsItem {
	/**
	 * Compétence field in *Réglages du site → Compétences*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_skills[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Item in *Réglages du site → Réseaux*
 */
export interface SettingsDocumentDataSocialsItem {
	/**
	 * Nom field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Adresse du profil field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: https://…
	 * - **API ID Path**: settings.socials[].external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
	
	/**
	 * Icône field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	icon: prismic.SelectField<"instagram" | "facebook" | "x" | "tiktok" | "vimeo" | "behance" | "youtube" | "linkedin">;
}

/**
 * Item in *Réglages du site → Créateurs du site*
 */
export interface SettingsDocumentDataCreatorsItem {
	/**
	 * Nom field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une ligne par personne
	 * - **API ID Path**: settings.creators[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Métier field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Développement
	 * - **API ID Path**: settings.creators[].job_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	job_title: prismic.KeyTextField;
	
	/**
	 * Site field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.creators[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Réglages du site documents
 */
interface SettingsDocumentData {
	/**
	 * Description du site field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Utilisée par Google et les pages sans description
	 * - **API ID Path**: settings.site_description
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_description: prismic.KeyTextField;/**
	 * Le site présente field in *Réglages du site*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Personne
	 * - **API ID Path**: settings.owner_type
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	owner_type: prismic.SelectField<"Personne" | "Organisation", "filled">;
	
	/**
	 * Nom field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Prénom et nom, ou nom de l'organisation
	 * - **API ID Path**: settings.owner_name
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_name: prismic.KeyTextField;
	
	/**
	 * Présentation field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une phrase : métier, spécialités, ville
	 * - **API ID Path**: settings.owner_description
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_description: prismic.KeyTextField;
	
	/**
	 * Portrait ou logo field in *Réglages du site*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Transmis à Google, pas affiché sur le site
	 * - **API ID Path**: settings.owner_image
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	owner_image: prismic.ImageField<never>;
	
	/**
	 * Métier field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Pour une personne seulement
	 * - **API ID Path**: settings.owner_job_title
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_job_title: prismic.KeyTextField;
	
	/**
	 * Ville field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_city
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_city: prismic.KeyTextField;
	
	/**
	 * Pays field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Code à deux lettres. Ex. FR
	 * - **API ID Path**: settings.owner_country
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_country: prismic.KeyTextField;
	
	/**
	 * Compétences field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_skills[]
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	owner_skills: prismic.GroupField<Simplify<SettingsDocumentDataOwnerSkillsItem>>;/**
	 * Email field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.email
	 * - **Tab**: Contact et réseaux
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * Réseaux field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[]
	 * - **Tab**: Contact et réseaux
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	socials: prismic.GroupField<Simplify<SettingsDocumentDataSocialsItem>>;/**
	 * Créateurs du site field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.creators[]
	 * - **Tab**: Crédit du site
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	creators: prismic.GroupField<Simplify<SettingsDocumentDataCreatorsItem>>;
}

/**
 * Réglages du site document from Prismic
 *
 * - **API ID**: `settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingsDocumentData>, "settings", Lang>;

export type AllDocumentTypes = AboutPageDocument | ArchivePageDocument | HomePageDocument | MenuDocument | ProjectListingPageDocument | ProjectPageDocument | SettingsDocument;

/**
 * Item in *AllFieldsTest → Default → Primary → Media group*
 */
export interface AllFieldsTestSliceDefaultPrimaryMediaGroupItem {
	/**
	 * Image field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Responsive image field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].responsive_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	responsive_image: prismic.ImageField<"medium" | "small">;
	
	/**
	 * link field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Link repeatable field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].link_repeatable
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link_repeatable: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Embed field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].embed
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed: prismic.EmbedField
	
	/**
	 * Media field in *AllFieldsTest → Default → Primary → Media group*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[].media
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	media: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Primary content in *AllFieldsTest → Default → Primary*
 */
export interface AllFieldsTestSliceDefaultPrimary {
	/**
	 * Media group field in *AllFieldsTest → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: all_fields_test.default.primary.media_group[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	media_group: prismic.GroupField<Simplify<AllFieldsTestSliceDefaultPrimaryMediaGroupItem>>;
}

/**
 * Default variation for AllFieldsTest Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AllFieldsTestSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AllFieldsTestSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AllFieldsTest*
 */
type AllFieldsTestSliceVariation = AllFieldsTestSliceDefault

/**
 * AllFieldsTest Shared Slice
 *
 * - **API ID**: `all_fields_test`
 * - **Description**: AllFieldsTest
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AllFieldsTestSlice = prismic.SharedSlice<"all_fields_test", AllFieldsTestSliceVariation>;

/**
 * Item in *ContactSlice → Default → Primary → Body*
 */
export interface ContactSliceSliceDefaultPrimaryBodyItem {
	/**
	 * Title field in *ContactSlice → Default → Primary → Body*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *ContactSlice → Default → Primary → Body*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Primary content in *ContactSlice → Default → Primary*
 */
export interface ContactSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: contact_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Body field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	body: prismic.GroupField<Simplify<ContactSliceSliceDefaultPrimaryBodyItem>>;
}

/**
 * Default variation for ContactSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ContactSlice*
 */
type ContactSliceSliceVariation = ContactSliceSliceDefault

/**
 * ContactSlice Shared Slice
 *
 * - **API ID**: `contact_slice`
 * - **Description**: ContactSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceSlice = prismic.SharedSlice<"contact_slice", ContactSliceSliceVariation>;

/**
 * Item in *MediaSlice → Default → Primary → columns*
 */
export interface MediaSliceSliceDefaultPrimaryColumnsItem {
	/**
	 * Embed video field in *MediaSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_slice.default.primary.columns[].embed
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed: prismic.EmbedField
	
	/**
	 * Image field in *MediaSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_slice.default.primary.columns[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *MediaSlice → Default → Primary*
 */
export interface MediaSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: media_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * columns field in *MediaSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: media_slice.default.primary.columns[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	columns: prismic.GroupField<Simplify<MediaSliceSliceDefaultPrimaryColumnsItem>>;
}

/**
 * Default variation for MediaSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MediaSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *MediaSlice*
 */
type MediaSliceSliceVariation = MediaSliceSliceDefault

/**
 * MediaSlice Shared Slice
 *
 * - **API ID**: `media_slice`
 * - **Description**: MediaSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MediaSliceSlice = prismic.SharedSlice<"media_slice", MediaSliceSliceVariation>;

/**
 * Item in *ProjectFeedSlice → Default → Primary → Custom projects*
 */
export interface ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem {
	/**
	 * Project field in *ProjectFeedSlice → Default → Primary → Custom projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.custom_projects[].project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	project: prismic.ContentRelationshipField<"project_page">;
}

/**
 * Primary content in *ProjectFeedSlice → Default → Primary*
 */
export interface ProjectFeedSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl">;
	
	/**
	 * Title field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Automatic projects length field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: Default is 3
	 * - **API ID Path**: project_feed_slice.default.primary.automatic_projects_length
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	automatic_projects_length: prismic.NumberField;
	
	/**
	 * Custom projects field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.custom_projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	custom_projects: prismic.GroupField<Simplify<ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem>>;
	
	/**
	 * Link field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for ProjectFeedSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectFeedSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProjectFeedSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ProjectFeedSlice*
 */
type ProjectFeedSliceSliceVariation = ProjectFeedSliceSliceDefault

/**
 * ProjectFeedSlice Shared Slice
 *
 * - **API ID**: `project_feed_slice`
 * - **Description**: ProjectFeedSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectFeedSliceSlice = prismic.SharedSlice<"project_feed_slice", ProjectFeedSliceSliceVariation>;

/**
 * Primary content in *SimpleTextSlice → Default → Primary*
 */
export interface SimpleTextSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: simple_text_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: simple_text_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: simple_text_slice.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Default variation for SimpleTextSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SimpleTextSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SimpleTextSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SimpleTextSlice*
 */
type SimpleTextSliceSliceVariation = SimpleTextSliceSliceDefault

/**
 * SimpleTextSlice Shared Slice
 *
 * - **API ID**: `simple_text_slice`
 * - **Description**: SimpleTextSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SimpleTextSliceSlice = prismic.SharedSlice<"simple_text_slice", SimpleTextSliceSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AboutPageDocument,
			AboutPageDocumentData,
			AboutPageDocumentDataSlicesSlice,
			ArchivePageDocument,
			ArchivePageDocumentData,
			ArchivePageDocumentDataSlicesSlice,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataMediaItem,
			HomePageDocumentDataSlicesSlice,
			MenuDocument,
			MenuDocumentData,
			ProjectListingPageDocument,
			ProjectListingPageDocumentData,
			ProjectListingPageDocumentDataSlicesSlice,
			ProjectPageDocument,
			ProjectPageDocumentData,
			ProjectPageDocumentDataSlicesSlice,
			ProjectPageDocumentDataAgenciesItem,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataOwnerSkillsItem,
			SettingsDocumentDataSocialsItem,
			SettingsDocumentDataCreatorsItem,
			AllDocumentTypes,
			AllFieldsTestSlice,
			AllFieldsTestSliceDefaultPrimaryMediaGroupItem,
			AllFieldsTestSliceDefaultPrimary,
			AllFieldsTestSliceVariation,
			AllFieldsTestSliceDefault,
			ContactSliceSlice,
			ContactSliceSliceDefaultPrimaryBodyItem,
			ContactSliceSliceDefaultPrimary,
			ContactSliceSliceVariation,
			ContactSliceSliceDefault,
			MediaSliceSlice,
			MediaSliceSliceDefaultPrimaryColumnsItem,
			MediaSliceSliceDefaultPrimary,
			MediaSliceSliceVariation,
			MediaSliceSliceDefault,
			ProjectFeedSliceSlice,
			ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem,
			ProjectFeedSliceSliceDefaultPrimary,
			ProjectFeedSliceSliceVariation,
			ProjectFeedSliceSliceDefault,
			SimpleTextSliceSlice,
			SimpleTextSliceSliceDefaultPrimary,
			SimpleTextSliceSliceVariation,
			SimpleTextSliceSliceDefault
		}
	}
}