// Contact details used across the site. Update them here, not in components.
// Matches countrycaravancare.co.uk.
export const contact = {
  email: 'countrycaravancare@gmail.com',
  phone: '07851816100',
  facebook: 'https://www.facebook.com/profile.php?id=61550717708822',
  instagram: 'https://www.instagram.com/countrycaravancareuk/',
  /** Listing in the MCEA (mobile caravan engineers) directory. */
  mcea: 'https://www.mobilecaravanengineers.co.uk/item/country-caravan-services/',
  /** Listing in the Approved Workshop Scheme (AWS) directory. */
  aws: 'https://www.approvedworkshops.co.uk/countrycaravancare',
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Country%20Caravan%20Care%20Wilmslow',
}

/** "07851816100" → "07851 816100" for display. */
export function formatPhone(phone: string) {
  return phone.replace(/^(\d{5})(\d+)$/, '$1 $2')
}
