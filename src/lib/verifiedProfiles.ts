// Only imported by the server-rendered profile route. One source record per college.
export interface VerifiedProfile {
  checked: string;
  founded: number;
  history: string;
  historyUrl: string;
  title: string;
  summary: string;
  questions: Array<{ question: string; answer: string; source: string; url: string }>;
}

const profiles = import.meta.glob<VerifiedProfile>('../data/verifiedProfiles/*.json', {
  eager: true,
  import: 'default',
});

export function verifiedProfile(id: string): VerifiedProfile | undefined {
  return profiles[`../data/verifiedProfiles/${id}.json`];
}
