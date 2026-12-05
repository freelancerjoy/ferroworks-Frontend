# Reference layout with CMS content

The eight supplied HTML files define the layout, wrappers, typography, spacing, colour and component styles. `ExactReferencePage.jsx` renders these reference nodes; `bindContent.js` maps existing CMS records into their content slots without replacing the reference layouts.

CMS hero copy, images, buttons, projects, services, blog articles, team, timeline, values, FAQ, client logos, contact information and CTA copy remain connected through the existing CmsProvider. Project routes resolve their own slug and content. The homepage contains only the eight sections present in the supplied home HTML. Other CMS sections are retained in storage but are not added to the homepage.

No CMS/database writes or data migrations are performed by this binding layer. The source HTML, CMS defaults and uploaded assets remain intact. The contact form still submits the existing multipart API fields.

Run `python frontend/scripts/import-designs.py` from the repository root to regenerate reference markup/styles. Run `node scripts/check-redesign.mjs` from frontend while Vite runs at 127.0.0.1:5173 to verify content binding, original hero typography/dimensions, project details, filters, slider and form submission with a mocked CMS/API.

Content length can change the natural height of a section; font sizes, layout rules and spacing continue to come from the supplied HTML. Sample records no longer replace existing CMS records.
