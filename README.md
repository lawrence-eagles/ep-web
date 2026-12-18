# vinext app

This project was created with create-vinext-app.

## Scripts

- `pnpm run dev` starts the vinext dev server.
- `pnpm run build` builds the Cloudflare Worker output.
- `pnpm run start` previews the built Worker locally.
- `pnpm run deploy` deploys the Cloudflare Worker.

<!--
The implementation I would choose for cookie consent
Rather than displaying a cookie banner every time someone opens Eaglespress, I recommend:
1. Keep the native mobile experience free of an unnecessary browser-style cookie pop-up.
2. Add a lightweight consent screen to the referral web landing page.
3. Do not set sid until the visitor accepts referral attribution.
4. Provide a privacy notice explaining the device information and referral tracking used by the application.
5. Add a way to withdraw any optional tracking consent.
This gives you a better user experience while addressing the actual tracking implementation.
 -->

<!--
in the image i uploaded, upscale the commuters and on-the-go readers image. make it a transparent background.
 -->

 <!-- 
Note I am using Vinext.
1. Use Tailwind CSS 4
2. Use lucide react
3. The hero image is here: /privacy-policy-hero-image.png use it
4. handle caching
5. Use Nextjs Link
6. Use Nextjs Image
7. I have created the Header component already. Below is the header component:


Import it like this and use it: import Header from "@/components/Header";
8.  I have created the Footer component already. Below is the footer component:


Import it like this and use it: import Footer from "@/components/Footer";
9. Make this page should be responsive
10. Note replace the privacy policies in the UI I uploaded with the real privacy policies in the PRIVACY-POLICY.md file i uploaded (this is the real privacy policy use it.)
  -->

<!--
2.5, 3.5, 4.4 9, 4.8, 10, 11, 12, 15
https://simpleicons.org/
 -->

<!--
The code above is my moderation/reports/page.tsx code. Update the code to implement the UI of the image i uploaded.

Note I am using Vinext.
1. Use Tailwind CSS 4
2. Use lucide react
3. The logo image is here: /eaglespress-web-logo.png use it
4. handle caching
5. Use Nextjs Link
6. Use Nextjs Image
7. When the view button in each list item is clicked it should link to /modration/reports/[reportsId]
8. use react query 5
9. use infinite scroll
10. the sidebar menu items should correctly highlight the active menu item
11. Handle loading state
12. Handle Error
13. Handle when the list is empty
14. To get the list of items call my moderationQueue controller below:



the endpoint is: /api/v1/moderation/reports

15. Make the sidebar a reusable component so that i can reuse it in other pages

16. The sidebar menu items should link as follows:
a. Analytics links to /moderation/analytics
b. Banned Users links to /moderation/banned-users
c. History links to /moderation/history
d. Moderators links to /moderation/moderators
e. Moderation links to /moderation/reports
f. Dashboard linkst to /moderation

return a complete production ready moderation/reports/page.tsx code. do not omit or miss anything.
 -->

 <!-- 
 update the image i uploaded as follows:
1. add History link item to the link items in the sidebar
2. add Moderators link item to the link items in the side bar
return the updated image.
  -->
