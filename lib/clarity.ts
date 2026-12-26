import { SITE } from "@/lib/site";

// Microsoft Clarity: clicks, scrolling and replays of visits, with no cookies.
// It runs on the live address only, and not for visitors whose browser asks not to be tracked.
// The privacy page and its questions describe exactly this, so change them together.
export const CLARITY_SCRIPT = `(function(c,l,a,r,i,t,y){
if(l.location.hostname!=="${new URL(SITE.url).hostname}"||c.navigator.globalPrivacyControl||c.navigator.doNotTrack==="1")return;
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
c[a]("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${SITE.clarityId}")`;
