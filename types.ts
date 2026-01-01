
export enum ProposalStatus {
    Pending = 'Pending',
    Active = 'Active',
    Passed = 'Passed',
    Failed = 'Failed',
    Executed = 'Executed',
    Canceled = 'Canceled',
}

export enum VoteOption {
    For = 'For',
    Against = 'Against',
    Abstain = 'Abstain',
}

export interface Proposal {
    id: string;
    title: string;
    description: string;
    proposer: string;
    status: ProposalStatus;
    votingPeriodStart: Date;
    votingPeriodEnd: Date;
    forVotes: number;
    againstVotes: number;
    abstainVotes: number;
    totalVotes: number;
    quorumThreshold: number; 
    passThreshold: number; 
    detailsLink: string;
    tags: string[];
    contractInteraction: {
        method: string;
        targetAddress: string;
        value: string;
        parameters: { name: string; type: string; value: string; }[];
    } | null;
    aiSummary?: string;
    aiImpactAnalysis?: string;
    aiRiskAssessment?: string;
}

export interface TreasuryAsset {
    id: string;
    name: string;
    symbol: string;
    amount: number;
    usdValue: number;
    contractAddress: string;
    logoUrl: string;
}

export interface Grant {
    id: string;
    proposalId: string;
    title: string;
    description: string;
    recipient: string;
    amount: number;
    tokenSymbol: string;
    status: 'Approved' | 'Pending' | 'Rejected' | 'Paid';
    milestones: { description: string; status: 'Completed' | 'Pending'; payment: number; }[];
    applicationDate: Date;
    approvalDate?: Date;
}

export interface Delegate {
    address: string;
    name: string;
    bio: string;
    votingPower: number;
    proposalsVoted: number;
    forRate: number;
    againstRate: number;
    lastActive: Date;
    socialLinks: { twitter?: string; github?: string; website?: string; };
    image?: string;
}

export interface UserProfile {
    walletAddress: string;
    currentVotingPower: number;
    delegatedTo?: string;
    delegators: string[];
    tokenBalance: number;
    notifications: Notification[];
}

export interface Notification {
    id: string;
    type: string;
    message: string;
    timestamp: Date;
    read: boolean;
    relatedEntityId?: string;
}

export interface GovernanceMetric {
    date: Date;
    totalProposals: number;
    activeProposals: number;
    passedProposals: number;
    failedProposals: number;
    totalVotesCast: number;
    uniqueVoters: number;
    participationRate: number;
    treasuryValue: number;
}
