import { Pick, ActualPick, ScoredPick, LeaderboardEntry, Prediction } from "@/types";

export function scorePick(
  predictedPick: Pick,
  actualPicks: ActualPick[]
): ScoredPick {
  const actual = actualPicks.find(
    (ap) => ap.prospectId === predictedPick.prospectId
  );

  if (!actual) {
    const anyPickAtSlot = actualPicks.find(
      (ap) => ap.pickNumber === predictedPick.pickNumber
    );
    if (!anyPickAtSlot) {
      return {
        pickNumber: predictedPick.pickNumber,
        prospectId: predictedPick.prospectId,
        actualPickNumber: null,
        points: 0,
        result: "pending",
      };
    }
    return {
      pickNumber: predictedPick.pickNumber,
      prospectId: predictedPick.prospectId,
      actualPickNumber: null,
      points: 0,
      result: "undrafted",
    };
  }

  const diff = Math.abs(predictedPick.pickNumber - actual.pickNumber);

  if (diff === 0) {
    return {
      pickNumber: predictedPick.pickNumber,
      prospectId: predictedPick.prospectId,
      actualPickNumber: actual.pickNumber,
      points: 10,
      result: "exact",
    };
  }
  if (diff === 1) {
    return {
      pickNumber: predictedPick.pickNumber,
      prospectId: predictedPick.prospectId,
      actualPickNumber: actual.pickNumber,
      points: 7,
      result: "within1",
    };
  }
  if (diff <= 3) {
    return {
      pickNumber: predictedPick.pickNumber,
      prospectId: predictedPick.prospectId,
      actualPickNumber: actual.pickNumber,
      points: 5,
      result: "within2_3",
    };
  }

  return {
    pickNumber: predictedPick.pickNumber,
    prospectId: predictedPick.prospectId,
    actualPickNumber: actual.pickNumber,
    points: 3,
    result: "far",
  };
}

export function scorePrediction(
  prediction: Prediction,
  actualPicks: ActualPick[]
): LeaderboardEntry {
  const picks = prediction.picks as Pick[];
  const scoredPicks = picks.map((pick) => scorePick(pick, actualPicks));

  const score = scoredPicks.reduce((sum, sp) => sum + sp.points, 0);
  const picksScored = scoredPicks.filter((sp) => sp.result !== "pending").length;

  return {
    id: prediction.id,
    playerName: prediction.playerName,
    score,
    maxPossible: 320,
    picksScored,
    totalPicks: picks.length,
    submittedAt: prediction.createdAt,
    scoredPicks,
  };
}

export function buildLeaderboard(
  predictions: Prediction[],
  actualPicks: ActualPick[]
): LeaderboardEntry[] {
  const entries = predictions.map((p) => scorePrediction(p, actualPicks));

  entries.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
  });

  return entries;
}
