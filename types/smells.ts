export interface GetPopular {
    smellType: string;
    reactionCount: number;
}

export interface GetRandom {
    _id: string;
    smellType: string;
    reactions: { reaction: string; _id: string }[];
    createdAt: string;
    __v: number;
}

export interface SubmitSmell {
    smellType: string;
    reaction: string;
}

export interface SmellReaction {
    _id: string;
    smellType: string;
    reactions: { reaction: string; _id: string }[];
    createdAt: string;
    __v: number;
}