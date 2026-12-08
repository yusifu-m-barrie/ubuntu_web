import { defineField, defineType } from "sanity";

const seoFields = [
  defineField({ name: "title", title: "SEO title", type: "string" }),
  defineField({ name: "description", title: "SEO description", type: "text", rows: 3 }),
  defineField({ name: "ogImage", title: "Open Graph image", type: "image" }),
];

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", type: "string", validation: (r) => r.required() }),
    defineField({ name: "shortName", type: "string" }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "logo", type: "image", options: { hotspot: true } }),
    defineField({ name: "logoUrl", title: "Logo path (migration)", type: "string", hidden: true }),
    defineField({ name: "favicon", type: "image" }),
    defineField({ name: "faviconUrl", title: "Favicon path (migration)", type: "string", hidden: true }),
    defineField({ name: "phoneFooter", title: "Phone (footer)", type: "string" }),
    defineField({ name: "phoneContact", title: "Phone (contact page)", type: "string" }),
    defineField({ name: "emails", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "addressLines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "addressFull", type: "text", rows: 3 }),
    defineField({
      name: "socials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string" },
            { name: "href", type: "string" },
          ],
        },
      ],
    }),
    defineField({ name: "footerAboutTitle", type: "string" }),
    defineField({ name: "footerAboutText", type: "text", rows: 3 }),
    defineField({ name: "footerContactTitle", type: "string" }),
    defineField({ name: "footerSocialTitle", type: "string" }),
    defineField({ name: "copyright", type: "string" }),
    defineField({ name: "credit", type: "string" }),
    defineField({ name: "mapEmbedUrl", type: "url" }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string" },
            { name: "href", type: "string" },
            { name: "accent", type: "boolean" },
            {
              name: "children",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    { name: "label", type: "string" },
                    { name: "href", type: "string" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  ],
});

export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", type: "string" }),
    defineField({ name: "heroLine1", type: "text" }),
    defineField({ name: "heroLine2", type: "text" }),
    defineField({ name: "heroCtaLabel", type: "string" }),
    defineField({ name: "heroCtaHref", type: "string" }),
    defineField({ name: "heroBackground", type: "image" }),
    defineField({ name: "heroBackgroundSrc", title: "Hero background path", type: "string", hidden: true }),
    defineField({
      name: "heroSlides",
      type: "array",
      of: [{ type: "image", fields: [{ name: "alt", type: "string" }, { name: "src", type: "string" }] }],
    }),
    defineField({ name: "introTitle", type: "string" }),
    defineField({ name: "introText", type: "text" }),
    defineField({
      name: "features",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "eyebrow", type: "string" },
            { name: "title", type: "string" },
            { name: "image", type: "image" },
            { name: "imageSrc", type: "string", hidden: true },
            { name: "imageAlt", type: "string" },
            {
              name: "imageOn",
              type: "string",
              options: { list: ["left", "right"] },
            },
          ],
        },
      ],
    }),
    defineField({ name: "testimonialsTitle", type: "string" }),
    defineField({ name: "testimonialsSubtitle", type: "text" }),
    defineField({
      name: "partners",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "src", type: "string" },
            { name: "alt", type: "string" },
            { name: "image", type: "image" },
          ],
        },
      ],
    }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", type: "string" }),
    defineField({ name: "heroSubtitle", type: "string" }),
    defineField({
      name: "heroSlides",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "src", type: "string" }] }],
    }),
    defineField({ name: "intro", type: "array", of: [{ type: "text" }] }),
    defineField({ name: "aimTitle", type: "string" }),
    defineField({ name: "aimText", type: "text" }),
    defineField({ name: "missionTitle", type: "string" }),
    defineField({ name: "missionText", type: "text" }),
    defineField({ name: "keyAreasTitle", type: "string" }),
    defineField({ name: "keyAreas", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "impactImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "impactImageSrc", type: "string", hidden: true }),
    defineField({ name: "impactImageAlt", type: "string" }),
    defineField({
      name: "capabilities",
      type: "array",
      of: [{ type: "object", fields: [{ name: "title", type: "string" }] }],
    }),
    defineField({ name: "teamTitle", type: "string" }),
    defineField({ name: "teamIntro", type: "text" }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const applyPage = defineType({
  name: "applyPage",
  title: "Apply page",
  type: "document",
  groups: [
    { name: "flyer", title: "Flyer", default: true },
    { name: "copy", title: "Page copy" },
    { name: "seo", title: "SEO" },
  ],
  preview: {
    select: { title: "heroTitle", subtitle: "heroKicker", media: "heroImage" },
  },
  fields: [
    defineField({
      name: "heroImage",
      title: "Programme flyer",
      description:
        "Upload the current application flyer (PNG or JPG). Click the image, then Upload, to replace it. Visitors see this flyer on the Apply page and can click it to open a larger view.",
      type: "image",
      group: "flyer",
      options: { hotspot: true, accept: "image/png,image/jpeg,image/webp" },
      fields: [
        defineField({
          name: "alt",
          title: "Flyer description (for accessibility)",
          type: "string",
          description: "Short description of the flyer, used if the image cannot be seen.",
        }),
      ],
    }),
    defineField({ name: "heroImageSrc", type: "string", hidden: true }),
    defineField({ name: "heroKicker", title: "Hero kicker (small orange line above the title)", type: "string", group: "copy" }),
    defineField({ name: "heroTitle", title: "Hero title", type: "string", group: "copy" }),
    defineField({ name: "scholarship", title: "Scholarship line", type: "string", group: "copy" }),
    defineField({ name: "headline", title: "Call for applications line", type: "string", group: "copy" }),
    defineField({ name: "intro", title: "Intro paragraph", type: "text", rows: 4, group: "copy" }),
    defineField({ name: "whoTitle", title: "Who can apply — title", type: "string", group: "copy" }),
    defineField({ name: "whoBody", title: "Who can apply — text", type: "text", rows: 4, group: "copy" }),
    defineField({ name: "expectTitle", title: "What to expect — title", type: "string", group: "copy" }),
    defineField({ name: "expectBody", title: "What to expect — text", type: "text", rows: 4, group: "copy" }),
    defineField({ name: "documentsTitle", title: "Required documents — title", type: "string", group: "copy" }),
    defineField({
      name: "documents",
      title: "Required documents — list",
      type: "array",
      of: [{ type: "string" }],
      group: "copy",
    }),
    defineField({ name: "documentsNote", title: "Required documents — file types note", type: "string", group: "copy" }),
    defineField({ name: "processTitle", title: "Simple process — title", type: "string", group: "copy" }),
    defineField({ name: "processBody", title: "Simple process — text", type: "text", rows: 4, group: "copy" }),
    defineField({ name: "privacyTitle", title: "Data protection — title", type: "string", group: "copy" }),
    defineField({ name: "privacyIntro", title: "Data protection — introduction", type: "text", rows: 4, group: "copy" }),
    defineField({
      name: "privacyPoints",
      title: "Data protection — points",
      type: "array",
      of: [{ type: "string" }],
      group: "copy",
    }),
    defineField({ name: "privacyContact", title: "Data protection — contact line", type: "string", group: "copy" }),
    defineField({ name: "readyTitle", title: "Ready to begin — title", type: "string", group: "copy" }),
    defineField({ name: "sendTo", type: "string", group: "copy" }),
    defineField({ name: "closingDate", title: "Application deadline", type: "string", group: "copy" }),
    defineField({ name: "ctaLabel", type: "string", group: "copy" }),
    defineField({ name: "ctaMailto", type: "string", group: "copy" }),
    defineField({ name: "seo", type: "object", fields: seoFields, group: "seo" }),
  ],
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "intro", type: "text" }),
    defineField({ name: "callTitle", type: "string" }),
    defineField({ name: "emailTitle", type: "string" }),
    defineField({ name: "visitTitle", type: "string" }),
    defineField({
      name: "formLabels",
      type: "object",
      fields: [
        { name: "firstName", type: "string" },
        { name: "lastName", type: "string" },
        { name: "email", type: "string" },
        { name: "message", type: "string" },
        { name: "submit", type: "string" },
      ],
    }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const careersPage = defineType({
  name: "careersPage",
  title: "Careers page",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", type: "string" }),
    defineField({ name: "heroSubtitle", type: "text" }),
    defineField({ name: "heroCta", type: "string" }),
    defineField({ name: "heroCtaHref", type: "string" }),
    defineField({ name: "heroVideoId", title: "YouTube video ID", type: "string" }),
    defineField({ name: "heroPoster", type: "image" }),
    defineField({ name: "heroPosterSrc", type: "string", hidden: true }),
    defineField({ name: "intro", type: "array", of: [{ type: "text" }] }),
    defineField({ name: "whyTitle", type: "string" }),
    defineField({ name: "whyText", type: "text" }),
    defineField({ name: "coursesTitle", type: "string" }),
    defineField({
      name: "courses",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "description", type: "text" },
            { name: "icon", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "slides",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string" }, { name: "src", type: "string" }] }],
    }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const experiencePage = defineType({
  name: "experiencePage",
  title: "Ubuntu Experience",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "body", type: "text" }),
    defineField({ name: "gallery", type: "array", of: [{ type: "image" }] }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const eventsPage = defineType({
  name: "eventsPage",
  title: "Events listing page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "body", type: "text" }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const postgraduatePage = defineType({
  name: "postgraduatePage",
  title: "Ubuntu Postgraduate",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "heroSubtitle", type: "text" }),
    defineField({
      name: "heroSlides",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }, { name: "src", type: "string" }] }],
    }),
    defineField({ name: "intro", type: "array", of: [{ type: "text" }] }),
    defineField({
      name: "highlights",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "text", type: "text" },
          ],
        },
      ],
    }),
    defineField({ name: "cohorts", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "ctaLabel", type: "string" }),
    defineField({ name: "ctaHref", type: "string" }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "photoUrl",
      title: "Photo URL (migration fallback)",
      type: "string",
      hidden: true,
      description: "Used until a Sanity image is uploaded. Example: /images/lorenzo-1-1.jpg",
    }),
    defineField({
      name: "linkedin",
      title: "LinkedIn profile URL",
      type: "url",
      description: "Full LinkedIn profile, e.g. https://www.linkedin.com/in/...",
    }),
    defineField({
      name: "facebook",
      title: "Facebook profile URL",
      type: "url",
      description: "Full Facebook profile URL.",
    }),
    defineField({
      name: "twitter",
      title: "X (formerly Twitter) profile URL",
      type: "url",
      description: "Full X/Twitter profile URL, e.g. https://x.com/username",
    }),
    defineField({ name: "order", type: "number" }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string" }),
    defineField({ name: "cohort", type: "string" }),
    defineField({ name: "quote", type: "text" }),
    defineField({ name: "image", type: "image" }),
    defineField({ name: "imageUrl", title: "Image path (migration)", type: "string", hidden: true }),
    defineField({ name: "order", type: "number" }),
  ],
});

export const alumni = defineType({
  name: "alumni",
  title: "Alumni",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "cohort", type: "string" }),
    defineField({
      name: "photo",
      type: "image",
      options: { hotspot: true },
      description: "Drag the hotspot onto the face so the postgraduate cards crop the portrait correctly.",
    }),
    defineField({ name: "photoUrl", title: "Photo path (migration)", type: "string", hidden: true }),
    defineField({ name: "order", type: "number" }),
    defineField({ name: "job", title: "Public role", type: "string" }),
    defineField({ name: "organization", type: "string" }),
    defineField({
      name: "publicOnSite",
      title: "Show full biography publicly",
      type: "boolean",
      initialValue: false,
      description: "When off, the site shows name, photo, cohort, role and organisation only.",
    }),
    defineField({ name: "residence", type: "string" }),
    defineField({ name: "birthPlace", type: "string" }),
    defineField({ name: "familyPlace", type: "string" }),
    defineField({ name: "socialHelp", type: "text" }),
    defineField({ name: "contact", type: "string" }),
    defineField({ name: "family", type: "text" }),
    defineField({ name: "age", type: "string" }),
    defineField({ name: "grade", type: "string" }),
    defineField({
      name: "internalNotes",
      type: "text",
      description: "Not shown on the public website.",
    }),
  ],
  preview: { select: { title: "name", subtitle: "cohort" } },
});

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery image",
  type: "document",
  fields: [
    defineField({ name: "image", type: "image" }),
    defineField({ name: "src", title: "Image path (migration)", type: "string", hidden: true }),
    defineField({ name: "alt", type: "string" }),
    defineField({ name: "order", type: "number" }),
  ],
});

export const galleryPage = defineType({
  name: "galleryPage",
  title: "Events & Gallery page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "heroSlides",
      type: "array",
      of: [{ type: "image", fields: [{ name: "alt", type: "string" }, { name: "src", type: "string" }] }],
    }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "excerpt", type: "text" }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "seo", type: "object", fields: seoFields }),
  ],
});

export const schemaTypes = [
  siteSettings,
  navigation,
  homePage,
  aboutPage,
  applyPage,
  contactPage,
  careersPage,
  experiencePage,
  eventsPage,
  galleryPage,
  postgraduatePage,
  teamMember,
  testimonial,
  alumni,
  galleryImage,
  post,
];
