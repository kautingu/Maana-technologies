# Maana Technologies — Website image and experience implementation

This package contains the updated static website, with the selected photographs from the supplied `Web pictures.zip` copied into `assets/images/` and referenced locally. The site no longer depends on external Unsplash image URLs for its page imagery.

## What changed

- Replaced the homepage's abstract hero artwork with a three-scene photographic carousel.
- Selected and placed supplied images across the homepage, service pages, About, Solutions, Industries, Projects and Contact pages.
- Converted selected images to WebP and resized them for web delivery. All image references are hard-coded relative paths in the HTML/CSS.
- Added carousel arrows, dots, slide count, progress indicator, autoplay, pause-on-hover/focus, touch swipe and reduced-motion support.
- Added subtle scroll reveals, card lift, image zoom and navigation underline transitions.
- Preserved the existing page structure, navigation, service descriptions, forms and brand identity.

## Exact image selection and placement

| File in `assets/images/` | Best use / placement | Why this image was selected |
|---|---|---|
| `hero-network.webp` | Homepage carousel slide 1 — primary landing image | Fibre/network cabling creates a strong, high-contrast technology visual and immediately signals connectivity and infrastructure. |
| `hero-code.webp` | Homepage carousel slide 2 | Close-up software/code workspace supports the digital development message without suggesting a specific completed product. |
| `hero-team.webp` | Homepage carousel slide 3 | Collaborative workplace image adds a human dimension and balances the technical visuals. |
| `it-support.webp` | IT Support & Operating-System Deployment service card and detail page | Technician working with computer equipment is the clearest match for hands-on IT support. |
| `business-systems.webp` | Business Systems service card and detail page | Modern connected workplace imagery suits systems, records and operational processes. |
| `connectivity.webp` | Connectivity & Networking card and detail page | Network cabling is a direct visual representation of structured connectivity. |
| `software.webp` | Software & Web Solutions card and detail page | Developer code screen is an unambiguous software-development visual. |
| `security.webp` | CCTV & Security Technology detail page and Solutions page | Visible CCTV cameras directly represent surveillance and monitoring technology. |
| `industrial.webp` | Industrial Technology detail page, Industries and Solutions pages | Server/industrial infrastructure conveys technical operations. Use as an illustrative image, not proof of a specific industrial deployment. |
| `office.webp` | Homepage mobile-service feature, About/Contact and corporate office industry panel | Bright contemporary workspace gives the brand a professional business setting. |
| `people.webp` | About page | Team discussion provides a people-centred visual for the company story. |
| `hardware.webp` | Hardware/technology feature and generic technical page backgrounds | Close-up hardware components communicate the physical technology layer. |
| `network.webp` | Solutions page network feature | Dense network infrastructure adds a strong technical detail image. |
| `education.webp` | Industries page — Schools & Education | Classroom scene is a direct match for the education sector. |
| `project.webp` | Projects page | Digital product/device workspace is suitable as a general project-technology visual. Do not present it as a Maana client project unless it is one. |
| `workstation.webp` | About page supporting image | Developer workstation adds visual variety and reinforces practical technical work. |

### Homepage carousel content

1. **Technology that moves with you.** Practical IT support, connected systems and carefully planned digital solutions. Background: `hero-network.webp`.
2. **Ideas into digital solutions.** Websites, software concepts and technology shaped around everyday work. Background: `hero-code.webp`.
3. **Better systems. Better possibilities.** Listening, understanding the environment and agreeing a clear scope. Background: `hero-team.webp`.

The carousel is configured for a 6.5-second interval, a 1.05-second crossfade, a gentle background scale effect and a left-to-right dark overlay so white text remains legible. It pauses while the pointer is over the carousel or keyboard focus is inside it. On mobile, users can swipe between slides.

## Image dimensions and optimisation

The selected source photographs have been exported as WebP at up to 2200 px on the long edge. They are stored in `assets/images/`. Most are approximately 100–780 KB after conversion. The hero images are wide landscape images; portrait images are used only in supporting placements where their crop works.

For any future replacement images, use these targets:

- Homepage carousel: 1920 × 1080 px (16:9), WebP, ideally 150–350 KB. Keep the main subject on the right or centre-right because the headline sits on the left.
- Service cards: 1200 × 900 px (4:3), WebP, ideally 100–250 KB.
- Service detail/supporting images: 1600 × 1000 px (16:10), WebP, ideally below 350 KB.
- Industry panels: 1200 × 800 px (3:2), WebP, ideally below 250 KB.
- Portrait or editorial supporting image: retain a portrait crop only when the design specifically uses a tall image.

## Page-by-page presentation

- **Home (`index.html`)**: carousel, service cards, mobile/onsite delivery explanation, four-step engagement process and enquiry call-to-action.
- **About (`about.html`)**: team/workplace imagery supports the company story and operating approach.
- **Solutions (`solutions.html`)**: visual service overview uses matching support, software, network, systems, security and industrial imagery.
- **Service detail pages (`services/`)**: one focused photograph per service, matching the page's subject. Existing scope and delivery qualifications remain in place.
- **Industries (`industries.html`)**: image panels for offices, education, retail, hospitality, industrial and logistics environments.
- **Projects (`projects.html`)**: technology imagery provides visual context. Replace these with real Maana project photographs and approved case-study details as those become available; do not imply stock images are completed client work.
- **Contact (`contact.html`)**: professional workspace imagery supports the enquiry section.

## Local preview

1. Extract the ZIP file.
2. Open the `maana-technologies` folder in Visual Studio Code.
3. Install/use the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.
4. Check all pages from the navigation: Home, About, Solutions, Projects, Industries, Contact and each individual service page.
5. Test desktop and mobile widths. Check carousel arrows, dots, autoplay, keyboard focus and swipe behaviour.

The site is plain HTML, CSS and JavaScript; it does not require npm, React, a build step or a server-side runtime.

## Publish to GitHub Pages

1. Upload the *contents* of the `maana-technologies` folder to the root of the intended GitHub repository (so `index.html` is at repository root).
2. Commit and push the files.
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose the production branch (usually `main`) and folder **/(root)**, then save.
5. Wait for the Pages deployment to finish and open the URL shown in Settings → Pages.
6. If the repository is a project site under `username.github.io/repository-name/`, relative paths used by this static site should continue to work. Do not add a leading slash to local asset paths.

## Before going live

- Add and verify Maana's official email address, phone number and WhatsApp number in `assets/js/main.js` inside the `CONFIG` object. The form currently prepares an email enquiry; it cannot deliver mail until a valid company email is configured.
- Confirm the service areas, appointment availability and any specialist capabilities before publishing stronger claims.
- Replace illustrative stock photography with genuine Maana team, equipment and project photographs when available and authorised.
- Check image licensing/attribution requirements for each downloaded source image and retain any required records.
- Test the enquiry form on the deployed site and confirm that the contact details reach the correct company inbox.
