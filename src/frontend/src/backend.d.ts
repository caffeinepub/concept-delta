import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    userName: string;
    rank: bigint;
    totalTime: bigint;
    score: bigint;
}
export type Time = bigint;
export interface Result {
    id: bigint;
    section1Time: bigint;
    userId: Principal;
    answers: Array<bigint>;
    submittedAt: Time;
    totalTime: bigint;
    score: bigint;
    section2Time?: bigint;
    testId: bigint;
    markedForReview: Array<boolean>;
}
export interface User {
    id: Principal;
    blocked: boolean;
    name: string;
    role: string;
    email: string;
    subscriptionVerified: boolean;
    registeredAt: Time;
    userClass: bigint;
}
export interface Suggestion {
    id: bigint;
    status: string;
    userId: Principal;
    text: string;
    submittedAt: Time;
}
export interface Test {
    id: bigint;
    testClass: bigint;
    subject: string;
    published: boolean;
    name: string;
    createdAt: Time;
    testType: string;
    scheduledFor?: Time;
    questionIDs: Array<bigint>;
    marksPerQuestion: bigint;
    section2Duration?: bigint;
    section1Duration: bigint;
}
export interface Question {
    id: bigint;
    option2Text?: string;
    option1Image?: Uint8Array;
    subject: string;
    option4Text?: string;
    explanation: string;
    correctAnswer: bigint;
    option4Image?: Uint8Array;
    questionImage?: Uint8Array;
    questionText?: string;
    option1Text?: string;
    option2Image?: Uint8Array;
    option3Text?: string;
    option3Image?: Uint8Array;
    questionClass: bigint;
}
export interface backendInterface {
    blockUser(principal: Principal): Promise<void>;
    createQuestion(questionText: string | null, questionImage: Uint8Array | null, option1Text: string | null, option1Image: Uint8Array | null, option2Text: string | null, option2Image: Uint8Array | null, option3Text: string | null, option3Image: Uint8Array | null, option4Text: string | null, option4Image: Uint8Array | null, correctAnswer: bigint, explanation: string, subject: string, questionClass: bigint): Promise<bigint>;
    createTest(name: string, testType: string, subject: string, testClass: bigint, section1Duration: bigint, section2Duration: bigint | null, questionIDs: Array<bigint>, marksPerQuestion: bigint): Promise<bigint>;
    deleteQuestion(id: bigint): Promise<void>;
    deleteTest(id: bigint): Promise<void>;
    getAllQuestions(subject: string | null, questionClass: bigint | null): Promise<Array<Question>>;
    getAvailableTests(testClass: bigint): Promise<Array<Test>>;
    getLeaderboard(testId: bigint): Promise<Array<LeaderboardEntry>>;
    getQuestion(id: bigint): Promise<Question>;
    getResult(_testId: bigint, _userId: Principal): Promise<Result>;
    getSuggestions(): Promise<Array<Suggestion>>;
    getTestById(id: bigint): Promise<Test>;
    getUser(principal: Principal): Promise<User>;
    publishTest(id: bigint): Promise<void>;
    registerUser(email: string, name: string, userClass: bigint): Promise<Principal>;
    submitSuggestion(text: string): Promise<bigint>;
    submitTest(testId: bigint, answers: Array<bigint>, section1Time: bigint, section2Time: bigint | null, markedForReview: Array<boolean>): Promise<bigint>;
    updateSuggestionStatus(id: bigint, status: string): Promise<void>;
    updateUser(name: string, userClass: bigint): Promise<void>;
    verifySubscription(principal: Principal, verified: boolean): Promise<void>;
}
