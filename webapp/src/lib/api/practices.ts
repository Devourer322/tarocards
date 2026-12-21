import { apiGet, apiPost } from "@/lib/api/client";
import type { PublicPractice } from "@/lib/practices/types";
import type { PracticeResultPayload } from "@/lib/db/practice-category";

export type PracticesListResponse = {
  practices: PublicPractice[];
};

export type PracticeDetailResponse = {
  practice: PublicPractice;
};

export type CreatePracticeResponse = {
  practice: PublicPractice;
  user: { availablePractice: number };
};

export function fetchPractices(): Promise<PracticesListResponse> {
  return apiGet<PracticesListResponse>("/api/practices");
}

export function fetchPractice(id: string): Promise<PracticeDetailResponse> {
  return apiGet<PracticeDetailResponse>(`/api/practices/${id}`);
}

export function createPractice(
  practiceId: string,
  result: PracticeResultPayload,
): Promise<CreatePracticeResponse> {
  return apiPost<CreatePracticeResponse>("/api/practices", {
    practiceId,
    result,
  });
}