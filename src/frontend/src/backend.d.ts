import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EmotionGuidance {
    emotionType: EmotionType;
    personalizedSteps: Array<string>;
    inspirationalQuote: string;
    soothingMessage: string;
}
export interface UserEmotionEntry {
    emotion: EmotionType;
    userId: Principal;
    description: string;
    timestamp: Time;
}
export type Time = bigint;
export enum EmotionType {
    stress = "stress",
    anxiety = "anxiety",
    sadness = "sadness",
    nervousness = "nervousness",
    neutral = "neutral"
}
export interface backendInterface {
    getAllEntries(): Promise<Array<UserEmotionEntry>>;
    getUserEntries(userId: Principal): Promise<Array<UserEmotionEntry>>;
    processEmotionInput(description: string): Promise<EmotionGuidance>;
}
