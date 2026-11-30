# Wireframe content audit

Source: `content-source/esperer-nutrition-wireframe.html`, copied unchanged from the supplied file. Its SHA-256 checksum is stored with `src/content/wireframe.json`. The JSON preserves text, punctuation and capitalization; HTML formatting whitespace is normalized. The runtime does not execute the source file's JavaScript or instructions.

| Page | URL | Content sections (excluding shared header/footer) |
|---|---|---|
| Home | / | 8, including the three-slide hero |
| About Us | /about | 9 |
| EON Therapy | /eon-therapy | 8 |
| Nutra-IQ | /nutra-iq | 8 |
| DINI Axis | /dini-axis | 6 |
| EIOMS | /eioms | 4 |
| Contact | /contact | 4 |

The newer seven-page wireframe replaces the old seven-section demo. No demo testimonials or invented clinical claims were carried forward. Headings, paragraphs, source notes, numbers, form labels and footer text are verified against the extracted strings. Functional accessibility labels and form success/error messages are implementation text, not replacement marketing copy.

## Source items still awaiting client content

- Home DINI description says “content direction pending”; retained verbatim.
- Home clinical advisory text also says “content direction pending”; retained verbatim.
- EON research includes `[Paper 1 Title] — [Authors], [Journal], [Year]` and the note “Repeats for 4 papers. Summarized in the site footer as "4 Published Studies."” These remain verbatim. No four invented publications were created.
- DINI has `"[Quote from Dr. Chattopadhyay — pending]"`; retained verbatim. Decorative science art is used instead of a fabricated founder portrait.
- The source does not provide a monograph or paper URLs. Those controls are visibly unavailable with explanatory tooltips, not broken downloads.
- BOD & Management Team and Newsroom appear in navigation but have no pages/content in the source; their labels remain unavailable. Product links route to product enquiries; Careers opens an email enquiry. Founder, clinical evidence and global-presence links route to existing source sections. Separate detail pages require supplied content.
- The Nutra-IQ checkbox wording includes quotation marks and “(unchecked by default)”; preserved exactly and the checkbox starts unchecked.
- No regulatory, medical or factual rewording was performed. Client approval of source claims and unfinished entries is still required before publication.

## Imagery

Three new bright AI-generated illustrative photographs show a family meal, a clinician consultation and collaborative laboratory research. They do not depict actual EN patients/staff. The supplied EN, Nutra-IQ and EIOMS logos are used without redesign. All colours and the DM Sans font are global in `src/styles/site.css`; paragraphs, descriptions, form text and footer copy are 16px on mobile and desktop.
