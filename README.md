# vinext app

This project was created with create-vinext-app.

## Scripts

- `pnpm run dev` starts the vinext dev server.
- `pnpm run build` builds the Cloudflare Worker output.
- `pnpm run start` previews the built Worker locally.
- `pnpm run deploy` deploys the Cloudflare Worker.

<!--
5. Build unsubscribe functionality from the beginning.

This is important for responsible email marketing and compliance. Make your privacy policy explain what information you collect, why you collect it, and how subscribers can withdraw consent.
 -->

<!--
in the image i uploaded, upscale the commuters and on-the-go readers image. make it a transparent background.
 -->

 <!-- 
Note I am using Vinext.
1. Use Tailwind CSS 4
2. Use lucide react
3. The hero image is here: /terms-and-conditions-hero-image.png use it
4. handle caching
5. Use Nextjs Link
6. Use Nextjs Image
7. I have created the Header component already. Below is the header component:


Import it like this and use it: import Header from "@/components/Header";
8.  I have created the Footer component already. Below is the footer component:


Import it like this and use it: import Footer from "@/components/Footer";
9. Make this page should be responsive
10. Note replace the terms and conditions in the UI I uploaded with the real terms and conditions in the TERMS-AND-CONDITION.md file i uploaded (this is the real terms and conditions use it.)
11. The privacy policy UI is the same as the terms-and-conditions/page.tsx UI you have implemented above, reuse the same implementation.
12. Your terms-and-conditions/page.tsx implementation above have the following code rabbit issues:
  a.  Apply sticky positioning to the grid item.

      At desktop widths, this wrapper has the same height as TableOfContents because the grid uses items-start. The sticky aside cannot move outside that wrapper, so the TOC scrolls away with the page. Sticky positioning remains constrained by its containing block. (w3.org)

      Move lg:sticky lg:top-6 to this wrapper. Give the TOC a viewport-bounded height and vertical scrolling so all 22 links remain reachable. Keep the mobile layout in normal flow.
  b.  Replace the existing policy phrase instead of appending another label.

      Clause 1.3 already ends with “our Privacy Policy, available at ”. This branch renders “…Privacy Policy, available at Privacy Policy, available at https://eaglespress.com”. Clause 14.2 renders “…Privacy Policy.Privacy Policy”.

      Render the policy phrase once, with Privacy Policy as the link. Preserve the surrounding sentence and punctuation.

      Make sure these issues are fixed in this privacy-policy/page.tsx implementation.

      return a complete production ready privacy-policy/page.tsx code. do not omit or miss anything.
  -->
