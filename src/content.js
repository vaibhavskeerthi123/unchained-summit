// All wording, dates, prices, names and links on the site live in this file.
const SITE = 'https://unchainedsummit.com'
const DXB = SITE + '/dubai/wp-content/uploads/sites/8/'

export const NAV = [
  ['Speakers', 'speakers'], ['Partners', 'partners'], ['About', 'about'],
  ['Events', 'events'], ['Experience', 'experience'], ['Contact', 'contact'],
]

export const EVENTS = [
  {
    id: 'dubai', city: 'Dubai', dates: '19–20 April 2027', venue: 'W Dubai – The Palm',
    blurb: 'The fourth edition. Two days of one-to-one networking and deal-flow for builders, investors and institutions.',
    stats: '1,500+ attendees, 300+ investors, 50+ speakers',
    price: 'US$149', until: 'until 28 February 2027',
    url: SITE + '/dubai/', tickets: SITE + '/dubai/buy-tickets', image: 'stills/dubai.webp',
    alt: 'The hotel and its curved pools on The Palm, seen from the air',
  },
  {
    id: 'danang', city: 'Da Nang', dates: '27–28 May 2027', venue: 'Da Nang, Vietnam',
    blurb: 'Leaders across digital assets, finance and technology, meeting on real adoption and market development.',
    stats: '1,500+ attendees, 250+ investors, 70+ speakers',
    price: 'US$79', until: 'until 26 March 2027',
    url: SITE + '/vietnam/', tickets: SITE + '/vietnam/buy-tickets', image: 'stills/danang.webp',
    alt: 'A lit bridge over a river and city lights at dusk, seen from the air',
  },
]

export const STATS = [
  { value: 1500, suffix: '+', label: 'attendees' },
  { value: 300, suffix: '+', label: 'investors' },
  { value: 50, suffix: '+', label: 'speakers' },
  { value: 27, prefix: 'US$', suffix: 'B+', label: 'in assets under management represented in April 2025' },
]

// Portraits are in public/speakers. To add someone: drop in a picture and add a line here.
export const SPEAKERS = [
  ['Prof. Ronghui Gu', 'Co-Founder and CEO', 'CertiK', 'ronghui-gu'],
  ['Ella Zhang', 'Head of YZi Labs', 'YZi Labs', 'ella-zhang'],
  ['Sreeram Kannan', 'Founder and CEO', 'EigenLayer', 'sreeram-kannan'],
  ['Kostas Chalkias', 'Co-Founder and Chief Cryptographer', 'Sui & Mysten Labs', 'kostas-chalkias'],
  ['Keone Hon', 'Co-Founder', 'Monad Foundation', 'keone-hon'],
  ['Katherine Dowling', 'General Counsel and Chief Compliance Officer', 'Bitwise Asset Management', 'katherine-dowling'],
  ['Jason P. Allegrante', 'Chief Legal and Compliance Officer', 'Fireblocks', 'jason-p-allegrante'],
  ['Abdulla Al Dhaheri', 'CEO', 'The Blockchain Center', 'abdulla-al-dhaheri'],
  ['Michael Heinrich', 'Co-Founder and CEO', '0G Labs', 'michael-heinrich'],
  ['Alex Svanevik', 'CEO', 'Nansen', 'alex-svanevik'],
].map(([name, role, org, file]) => ({ name, role, org, photo: `speakers/${file}.webp` }))

export const ALSO = [
  ['Andrew Vranjes', 'Chief Revenue Officer', 'Blockdaemon', 'andrew-vranjes'],
  ['Shri Ashish Shelar', 'Minister of Electronics, Information Technology, Artificial Intelligence and Cultural Affairs', 'Government of Maharashtra', 'shri-ashish-shelar'],
  ['Yat Siu', 'Co-Founder and Executive Chairman', 'Animoca Brands', 'yat-siu'],
  ['Alex Murashkin', 'Chief Security Officer', 'Quantstamp', 'alex-murashkin'],
  ['Nils Andersen-Röed', 'Global Head of FIU', 'Binance', 'nils-andersen-roed'],
  ['Greg Scanlon', 'VP Quantitative Blockchain', 'Franklin Templeton Digital Assets', 'greg-scanlon'],
  ['May Zabaneh', 'VP of Product, Blockchain, Crypto and Digital Currencies', 'PayPal', 'may-zabaneh'],
  ['Bam Azizi', 'CEO and Co-Founder', 'Mesh', 'bam-azizi'],
  ['Jack Platts', 'CIO and Co-Founder', 'Hypersphere Capital', 'jack-platts'],
  ['Tekin Salimi', 'Founder and Managing Partner', 'dao5', 'tekin-salimi'],
  ['Ben Lakoff', 'General Partner', 'Bankless Ventures', 'ben-lakoff'],
  ['Yan Ma', 'Executive Director', 'Spartan Group', 'yan-ma'],
  ['Mr. Le Son Phong', 'Vice Chairman', 'Viet Nam International Financial Center, Da Nang City', 'le-son-phong'],
  ['Mr. To Tran Hoa', 'Permanent Deputy Head, Crypto Asset Market Supervision Department', 'State Securities Commission of Vietnam', 'to-tran-hoa'],
  ['Clarence Chan', 'Singapore CEO and Head of Investment Oversight and Client Solutions, APAC', 'BNY Investments', 'clarence-chan'],
  ['Kevin Lee', 'Chief Business Officer', 'Gate', 'kevin-lee'],
  ['Annabelle Huang', 'Co-Founder and CEO', 'Altius Labs', 'annabelle-huang'],
  ['Jason Tay', 'CEO', 'HashKey OTC', 'jason-tay'],
  ['Duke Du', 'Co-Founder and CTO', 'OpenEden', 'duke-du'],
  ['Dyma Budorin', 'Co-Founder and CEO', 'Hacken', 'dyma-budorin'],
  ['Pramod Mishra', 'Director, Tokenisation and Programmable Money Lead', 'PwC', 'pramod-mishra'],
  ['Ashish Singhal', 'CEO', 'IBDIC', 'ashish-singhal'],
  ['Dinesh Dahiya', 'Vice President', 'OpenZeppelin', 'dinesh-dahiya'],
  ['Ashutosh Dubey', 'Head Innovation', 'Jio Financial Services', 'ashutosh-dubey'],
].map(([name, role, org, file]) => ({ name, role, org, photo: `speakers/${file}.webp` }))

export const SPEAKERS_URL = SITE + '/dubai/speakers'
export const SPEAK_EMAIL = 'speaking@aeternuminc.com'

// Attendee breakdown published for the previous edition. Adds up to 100.
export const ROLES = [
  { n: 44, label: 'Founders, general partners and C-level', color: '#FF6B00' },
  { n: 18, label: 'Directors and regional heads', color: '#3E5BEA' },
  { n: 14, label: 'Senior managers and department heads', color: '#FFFFFF' },
  { n: 24, label: 'Advisors, consultants and freelancers', color: '#4B4180' },
]
export const WHO = ['Founders', 'Investors', 'Web3 entrepreneurs', 'Blockchain developers', 'Institutional leaders', 'Venture capital firms', 'Technology executives']
export const REGIONS = [
  { city: 'Dubai', parts: [['Middle East', 32], ['Rest of Asia', 27], ['Europe', 20], ['North America', 16], ['Rest of world', 5]] },
  { city: 'Da Nang', parts: [['Vietnam', 50], ['Rest of Asia', 20], ['MENA and Europe', 15], ['Americas', 10], ['Rest of world', 5]] },
]

const logo = (name, slug) => ({ name, logo: `${DXB}2025/09/unchained-summit-april-2025-${slug}.png` })
export const PARTNERS = {
  headline: ['Binance', 'Google', 'PayPal', 'Ripple', 'Solana', 'OKX', 'Franklin Templeton', 'Animoca Brands'].map((n) => logo(n, n.toLowerCase().replace(/ /g, '-'))),
  room: ['CertiK', 'Fireblocks', 'Sui', 'Polygon', 'Monad Foundation', 'EigenLayer', 'YZi Labs', 'NEAR Foundation', 'Trust Wallet', 'Blockdaemon', 'Gate', 'Hacken', 'Filecoin Foundation', 'Bankless Ventures', 'Spartan', 'Lemniscap', 'Hypersphere', 'RockawayX', 'Greenfield', 'Fenbushi Capital', 'CMT Digital', 'Movement'],
  sponsors: ['Avalanche', 'Fireblocks', 'NEAR', '0G', 'Filecoin Foundation', 'Sumsub', 'VerifyVASP', 'Tangem', 'Bitget Wallet', 'Securosys', 'Altius Labs', 'Kite AI', 'Mantle', 'BTSE', 'OpenEden', 'Aethir'],
  media: ['Coin Edition', 'Cointelegraph', 'Bitcoin.com', 'BeInCrypto', 'crypto.news', 'U.Today', 'Arabian Business', 'Coin Bureau', 'Blockchain Reporter'],
  associations: ['Vietnam’s VBA', 'Singapore FinTech Association', 'Japan Cryptoasset Business Association', 'Indonesia Blockchain Center', 'Women in Crypto', 'India Fintech Forum', 'TiE Mumbai', 'Bharat Web3'],
}
export const SPONSOR_URL = SITE + '/dubai/enquire'

export const EXPERIENCE = [
  ['Keynotes', 'The people running the networks, funds and exchanges, in their own words.'],
  ['Panel discussions', 'Regulation, custody, stablecoins, tokenization, AI and Web3.'],
  ['Fireside chats', 'Longer conversations with the people behind the headlines.'],
  ['Investor meetups', 'Founders and capital at the same table.'],
  ['Pitch competition', 'About five minutes on stage. Dubai applications close 5 April 2027.', ['Apply to pitch', SITE + '/dubai/pitch-competition']],
  ['Networking', 'One-to-one time, built into both days.'],
  ['Afterparty', 'Where the panel ends and the conversation keeps going.'],
]

export const CONTACT = {
  emails: [['General', 'info'], ['Speaking', 'speaking'], ['Sponsorship', 'sponsorships'], ['Investors', 'investors'], ['Delegates', 'delegates'], ['Media', 'media']].map(([l, u]) => [l, u + '@aeternuminc.com']),
  phones: [['UAE', '+971 55 243 1191'], ['India', '+91 95838 91838']],
  social: [['LinkedIn', 'https://www.linkedin.com/showcase/unchained-summit/'], ['X', 'https://x.com/UnchainedSummit'], ['Instagram', 'https://www.instagram.com/UnchainedSummit/'], ['Telegram', 'https://t.me/aeternuminc']],
  legal: [['Privacy policy', SITE + '/privacy-policy/'], ['Terms and conditions', SITE + '/dubai/terms-and-conditions']],
}

// Film captions live in src/sections/Film.jsx.
// `steps` lists [source frames, pictures per source frame]. The film rests on an original frame whenever scrolling stops.
export const FILM = { frames: 442, phoneFrames: 221, steps: [[31, 4], [8, 3], [9, 4], [9, 3], [31, 4], [10, 4], [22, 3]] }
