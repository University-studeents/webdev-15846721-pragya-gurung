## Change – Opening hours table (11 Dec 2026)
Before: WAVE flagged the opening hours table as a "layout table" (6 alerts).
Change: Added a caption and row headers (<th scope="row">) so screen readers read it as data.
After: Layout table alert removed (5 alerts, 0 errors, 0 contrast errors).
Remaining alerts reviewed and kept:
- 4 "possible heading": styled labels, not section titles
- 1 "redundant link": "Book a session" is the main call to action, kept on purpose 


## Change – Lighthouse fixes on booking page (11 Dec 2026)
Before: Performance 96, Accessibility 100, Best Practices 96, SEO 90.
Issues: missing meta description; Google Font and script.js render-blocking.
Changes: added meta description, preconnect to fonts.gstatic.com, defer on script.js.
After: Performance 97, Accessibility 100, Best Practices 96, SEO 100.
Note: performance change is small and within Lighthouse's normal run-to-run variation.



“Cognitive walkthrough showed James may worry about remembering his email. Changed the label to make it clear the field can be left blank.”