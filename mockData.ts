
import { 
    Proposal, ProposalStatus, TreasuryAsset, Grant, Delegate, UserProfile, GovernanceMetric 
} from './types';

const generateRandomAddress = () => `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`;
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;

export const mockProposals: Proposal[] = Array.from({ length: 30 }).map((_, i) => {
    const statusOptions = Object.values(ProposalStatus);
    const status = i < 5 ? ProposalStatus.Active : statusOptions[randomInt(0, statusOptions.length - 1)];
    const startDate = new Date(Date.now() - randomInt(1, 30) * 24 * 60 * 60 * 1000);
    const endDate = new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000);

    return {
        id: `ETH-${1000 + i}`,
        title: `Proposal ${i + 1}: ${[
            "Allocate 500k USDC for Q3 Marketing Initiatives",
            "Update Protocol Fee Structure to 0.15%",
            "Onboard Chainlink Data Feeds for L2 Integration",
            "Community Grant for DeFi Education Hub",
            "Treasury Diversification into Staked ETH",
            "Establish Strategic Partnership with Polygon Labs"
        ][i % 6]}`,
        description: "This proposal aims to optimize the protocol's resource allocation and improve long-term sustainability. By implementing these changes, we expect a 20% increase in community engagement and better capital efficiency within the DAO treasury.",
        proposer: generateRandomAddress(),
        status,
        votingPeriodStart: startDate,
        votingPeriodEnd: endDate,
        forVotes: randomInt(1000000, 5000000),
        againstVotes: randomInt(500000, 2000000),
        abstainVotes: randomInt(100000, 500000),
        totalVotes: 0, 
        quorumThreshold: 0.15,
        passThreshold: 0.50,
        detailsLink: "https://etherdao.org/proposals/details",
        tags: ["Treasury", "Protocol", "Community"],
        contractInteraction: null
    };
}).map(p => ({ ...p, totalVotes: p.forVotes + p.againstVotes + p.abstainVotes }));

export const mockTreasury: TreasuryAsset[] = [
    { id: '1', name: 'Ethereum', symbol: 'ETH', amount: 4500, usdValue: 13500000, contractAddress: '0x0', logoUrl: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
    { id: '2', name: 'USD Coin', symbol: 'USDC', amount: 12000000, usdValue: 12000000, contractAddress: '0x...', logoUrl: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
    { id: '3', name: 'Lido Staked ETH', symbol: 'stETH', amount: 2000, usdValue: 6000000, contractAddress: '0x...', logoUrl: 'https://cryptologos.cc/logos/lido-staked-eth-steth-logo.png' }
];

export const mockDelegates: Delegate[] = Array.from({ length: 8 }).map((_, i) => ({
    address: generateRandomAddress(),
    name: `Delegate ${['Nova', 'Zenth', 'Aether', 'Vortex', 'Pulse', 'Cipher', 'Flux', 'Solar'][i]}`,
    bio: "Long-term protocol supporter with expertise in smart contract security and DeFi governance.",
    votingPower: randomInt(2000000, 15000000),
    proposalsVoted: randomInt(10, 50),
    forRate: randomFloat(0.6, 0.9),
    againstRate: randomFloat(0.05, 0.2),
    lastActive: new Date(),
    socialLinks: { twitter: "https://twitter.com/delegate" },
    image: `https://picsum.photos/seed/delegate${i}/200`
}));

export const mockUserProfile: UserProfile = {
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    currentVotingPower: 150000,
    delegatedTo: undefined,
    delegators: [],
    tokenBalance: 250000,
    notifications: [
        { id: '1', type: 'Proposal', message: 'Proposal ETH-1005 is now Active for voting.', timestamp: new Date(), read: false }
    ]
};

export const mockMetrics: GovernanceMetric[] = Array.from({ length: 12 }).map((_, i) => ({
    date: new Date(2023, i, 1),
    totalProposals: 10 + i * 2,
    activeProposals: randomInt(1, 5),
    passedProposals: randomInt(5, 8),
    failedProposals: randomInt(1, 3),
    totalVotesCast: randomInt(50000000, 80000000),
    uniqueVoters: randomInt(500, 1200),
    participationRate: randomFloat(0.12, 0.25),
    treasuryValue: 30000000 + i * 1000000
}));
