// Public settings. Never include API keys, passwords, private deal terms or player data.
// Duplicate the disabled object for each new brand. Keep IDs unique and stable.
// Confirm the deal and Irish eligibility before enabling a new brand.
// trackingParam must be agreed with the network. The logo and review paths are local.
// games contains placement slugs only. A placement does not imply game availability.
window.slotsFreePartners = [
  {
    id: 'goldenplay',
    enabled: true,
    name: 'GoldenPlay',
    logoPath: 'goldenplay.png',
    reviewPath: 'goldenplay-casino-review.html',
    description: 'Casino and sportsbook. We could not confirm eligibility for residents of Ireland. Check the current country restrictions and withdrawal terms.',
    affiliateUrl: 'https://record.gplaynetopartners.com/_pWtJLbRqyspQmk4VfOXiD2Nd7ZgqdRLk/1/?pg=1&payload=&cid=',
    trackingParam: 'payload',
    termsUrl: '',
    homepage: true,
    games: ['man-vs-ape']
  },
  {
    id: 'newbrand',
    enabled: false,
    irelandConfirmed: false,
    name: '',
    logoPath: '',
    reviewPath: '',
    description: '',
    affiliateUrl: '',
    trackingParam: '',
    termsUrl: '',
    homepage: false,
    games: []
  }
];
