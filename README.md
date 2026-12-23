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
The code above is my moderation/reports/[reportsId]/user/page.tsx code. Update the code to implement the UI of the image i uploaded.

Note I am using Vinext.
1. Use Tailwind CSS 4
2. Use lucide react
3. handle caching
4. Use Nextjs Link
5. Use Nextjs Image
6. use react query 5
7. Handle loading state
8. Handle Error
9.  I have created the sidebar component already. Below is sidebar component:


import it like this and use it: "@/components/moderation/ModerationSidebar"

10. I have created the header component already. Below is the header component:


import it like this and use it: import ModerationHeader from "@/components/moderation/ModerationHeader"

11. You can get the Report details data for this page by calling my getModerationReportController controller below:



Note I am linking from my moderation queue page to this moderation/reports/[reportsId]/user/page.tsx page like this:

<Link
    href={`/moderation/reports/${encodeURIComponent(report.id)}/${encodeURIComponent(report.targetType)}`}
    aria-label={`View report ${report.id}`}
  >
  View
</Link>

12. When any of these buttons are clicked: "Mark as in Review", "Resolve Report", or "Dismiss Report", call my updateModerationReportController controller below --- set the appropraite status:



13. When the Ban User Button is clicked, call the banUserController controller below:



14. A toast should be shown when an action is successful or fails. The page  should use its own lightweight toast component, so you don't need to install react-hot-toast or sonner.

15. Add a confirmation dialog before a user gets banned.


return a complete production ready moderation/reports/[reportsId]/user/page.tsx code. do not omit or miss anything.
 -->
