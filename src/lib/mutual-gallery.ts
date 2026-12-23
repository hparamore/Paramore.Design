/**
 * The Mutual "Concept to Ship" wall: one image per Figma page, in order.
 * Files live in public/assets/projects/mutual/. Used by both the classic
 * Mutual page and the streaming theme's version, so edit the list here only.
 */
export const mutualCards: string[] = [
  '01-Plan Cards - L.webp',
  '02-Paywall Liked Profiles - L.webp',
  '03-Promo Link - L.webp',
  '04-Free Notes - L.webp',
  '05-Who Sees You - L.webp',
  '06-Distance Update - L.webp',
  '07-PhotoLikeRate.webp',
  '08-Plan Selection Paywall - L.webp',
  '09-Note Update - L.webp',
  '10-Gold Notes - L.webp',
  '11-NewLikedYou.webp',
  '12-Distance Update - L.webp',
  '13-Free Notes - L.webp',
  '14-Match Controls on Liked Profile - L.webp',
  '15-Like History - L.webp',
  '16-Interest Search - L.webp',
  '17-Interest Sub Preview - L.webp',
  '18-Free Daily Like Reveal - L.webp',
  '19-Resubscribe Discount - L.webp',
  '20-Its Mutual Update - L.webp',
  '21-Chat Threads Update - L.webp',
  '22-PinConvo.webp',
  '23-Gold Notes - L.webp',
  '24-Undo Toast - L.webp',
  '25-Manage Subscription - L.webp',
  '26-Quick Message - L.webp',
  '27-Premium Rebrand - L.webp',
  '28-Common Ground - L.webp',
  '29-Icebreakers - L.webp',
  '30-AI Conversation Topics - L.webp',
  '31-MassDismiss.webp',
  '32-Match Introduction - L.webp',
  '33-Voice Messaging - L.webp',
  '34-Chat Interactions  - L.webp',
  '35-Mutual Intro - L.webp',
  '36-Prompts in Potentials - L.webp',
  '37-Rate Us.webp',
  '38-Pandemic Pricing - L.webp',
  '39-Talk about their Profile - L.webp',
  '40-Liked Context in Chat - L.webp',
  '41-New Note and Like View - L.webp',
  '42-NewVerificationImage.webp',
  '43-Profile Prompt Update - L.webp',
  '44-Updated Legacy Pricing - L.webp',
  '45-Paywall Update 2025 - L.webp',
  '46-App Icons - L.webp',
  '47-Note View in Chat - L.webp',
  '48-Boost - L.webp',
  '49-Ark Paywall Discount - L.webp',
  '50-New Subscription Menu - L.webp',
  '51-Updated Empty Chat - L.webp',
  '52-NewDelete.webp',
  '53-Updated Profile.webp',
  '54-NewBirthdayPicker.webp',
  '55-Helpful Note Hints - L.webp',
  '56-GoldNoteHelper.webp',
  '57-NewLogin.webp',
  '58-Free Liked You - L.webp',
  '59-Interests - L.webp',
  '60-Permissions Update.webp',
  '61-FasterAccountCreation.webp',
  '62-Notes and Likes Tab - L.webp',
  '63-FreeBoost.webp',
  '64-NewAccountReview.webp',
  '65-MutualPromoLink.webp',
  '66-2025 debrief.webp',
  '67-NewProfiles.webp',
  '68-NewSpeedHome.webp'
];

/** "12-Distance Update - L.webp" -> "Distance Update" */
export function mutualCardTitle(file: string): string {
  return file
    .replace(/^\d+-/, '')
    .replace(/\s*-\s*L(?=\.\w+$)/i, '')
    .replace(/\.(png|webp|jpe?g)$/i, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}
