export interface Project {
  title: string
  date: string
  year: string
  tags: string[]
  description: string
  image?: string
  link?: { label: string; url: string }
  team?: string[]
}

export const projects: Project[] = [
  {
    title: 'Finance-Bot',
    date: '2025 – Present',
    year: '2025',
    tags: ['Python', 'SQLite', 'CLI'],
    description:
      'A local-first, open-source CLI tool that parses credit card statements, stores transactions in a database, categorizes spending, and exports finances to CSV for easy analysis.',
    image: '/images/finance-bot.svg',
    link: { label: 'GitHub', url: 'https://github.com/chrisyjchiu/finance-bot' },
  },
  {
    title: 'Cash Me Out',
    date: 'June 2024',
    year: '2024',
    tags: ['Kotlin', 'Cash App', 'Hackweek Winner'],
    description:
      'Split-bill payments directly via Pay with Cash App on Square terminals, eliminating the need for third-party apps. Won Square Hackweek 2024 and was presented to Core leadership.',
    image: '/images/cashmeout.svg',
    team: ['Channelle Cheung', 'Jemar Jones', 'Kunal Dewan', 'Phong Huynh', 'Ruonan Jia', 'and more'],
  },
  {
    title: 'Detecting Sensor Drift at Clayoquot Slope',
    date: 'Aug 2021',
    year: '2021',
    tags: ['Python', 'Outlier Detection', 'Time Series'],
    description:
      'Capstone project with Ocean Networks Canada: explored and developed proximity- and prediction-based outlier detection techniques on ocean sensor data at Clayoquot Slope.',
    image: '/images/ONC-square.jpg',
    team: ['Grace Li', 'Sunny Deng', 'Shu Han', 'Liam Nguyen'],
  },
  {
    title: 'Automatic Lane Detection for Autonomous Driving',
    date: 'Aug 2021',
    year: '2021',
    tags: ['Python', 'Keras/TensorFlow', 'Computer Vision'],
    description:
      'Implemented a SegNet and a CNN to detect and regenerate lane markings from road images.',
    image: '/images/lane-detection-square.jpeg',
    link: { label: 'GitHub', url: 'https://github.com/gracelzr/LaneDetection' },
    team: ['Grace Li', 'Yang Yang'],
  },
  {
    title: 'Battlesnake Bot',
    date: 'Aug 2021',
    year: '2021',
    tags: ['Python', 'Reinforcement Learning'],
    description:
      'Explored different machine learning techniques to compete in Battlesnake, a multiplayer twist on the classic game of Snake.',
    image: '/images/battlesnake-logo-square.jpg',
    team: ['Farid Anjidani', 'Sunny Deng'],
  },
  {
    title: 'Sealed Bid Auction Contract',
    date: 'July 2021',
    year: '2021',
    tags: ['Solidity', 'Ethereum', 'Blockchain'],
    description:
      'A smart contract that runs a sealed bid auction end to end: blinded bidding with deposits, a commit–reveal phase, and automatic settlement to the highest bidder with refunds for the rest.',
    image: '/images/auction-square.jpg',
    link: { label: 'GitHub', url: 'https://github.com/christopher-chiu/AuctionContract' },
  },
  {
    title: 'Drip Bayless: Finding the Lost Drip',
    date: 'Jan 2021',
    year: '2021',
    tags: ['Twine', 'Photoshop', 'Global Game Jam'],
    description:
      'A text adventure game built with my team for Global Game Jam 2021.',
    image: '/images/dripbayless.png',
    link: { label: 'Play it', url: 'https://drip-bayless.neocities.org/Drip_Bayless.html' },
    team: ['Ryan Soares', 'Jerry Chen', 'Raza Ghaffar', 'Jimmy Huang'],
  },
  {
    title: 'Jungle Chess',
    date: 'Dec 2020',
    year: '2020',
    tags: ['Java', 'JavaFX'],
    description:
      'Jungle Chess (Dou Shou Qi) is a classic Chinese board game, implemented in Java with a JavaFX interface.',
    image: '/images/doushouqi-square.png',
    link: { label: 'GitHub', url: 'https://github.com/christopher-chiu/JungleChess' },
  },
  {
    title: 'Pan Am Public Art Project',
    date: '2015',
    year: '2015',
    tags: ['Public Art', 'Visual Arts'],
    description:
      'Public art celebrating the TO2015 Pan Am Games — one of eight Unionville High School student artists who designed street stencils and traffic-box wraps installed around the Markham Pan Am Centre.',
    link: {
      label: 'City of Markham',
      url: 'https://www.markham.ca/arts-culture-library/public-art/pan-am-public-art-project',
    },
  },
]
